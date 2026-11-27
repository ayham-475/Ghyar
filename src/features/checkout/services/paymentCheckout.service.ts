import { apiRequest } from '../../../lib/api/client';
import { API_ENDPOINTS } from '../../../lib/api/endpoints';
import {
  CartService,
  EnrichedCartItemView,
  getOrCreateGuestCartToken,
} from '../../cart/services/cart.services';
import { YEMEN_GOVERNORATES } from '../data/yemenPaymentConfig';
import {
  BuyerMode,
  CompletePaymentBundle,
  CustomerOrderRecord,
  DeliveryFormState,
  OrderItemRecord,
  PaymentFormState,
  PaymentReceiptRecord,
  PaymentRequestRecord,
  PaymentRequestStatus,
  VendorSubOrderRecord,
  YemenPaymentChannel,
} from '../types';

const PLATFORM_COMMISSION_RATE = 0.08;

export interface ExecuteCheckoutInput {
  userId: string | number | null;
  buyerMode: BuyerMode;
  items: EnrichedCartItemView[];
  delivery: DeliveryFormState;
  payment: PaymentFormState;
  subTotalYer: number;
  shippingTotalYer: number;
  vatAmountYer: number;
  grandTotalYer: number;
}

export interface SubmitReceiptInput {
  paymentRequest: PaymentRequestRecord;
  channel: YemenPaymentChannel;
  amountYer: number;
  payerPhone: string;
  receiptNumber: string;
  senderName?: string;
  receiptImageUrl?: string | null;
}

function makeSealCode(storeId: string | number): string {
  return `SEAL-${storeId}-${Math.random().toString(36).substring(2, 7).toUpperCase()}`;
}

export const PaymentCheckoutService = {
  /** 1. حجز المخزون لمدة 15 دقيقة قبل الدفع */
  async createAtomicReservations(
    userId: string | number | null,
    items: EnrichedCartItemView[]
  ): Promise<string> {
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    const now = new Date().toISOString();
    const guestToken = userId ? null : getOrCreateGuestCartToken();

    await Promise.all(
      items
        .filter((i) => i.inventory_id != null)
        .map((item) =>
          apiRequest(API_ENDPOINTS.inventoryReservations, {
            method: 'POST',
            body: JSON.stringify({
              user_id: userId,
              guest_session_token: guestToken,
              inventory_id: item.inventory_id,
              store_id: item.store_id,
              reserved_qty: item.quantity,
              status: 'active',
              expires_at: expiresAt,
              created_at: now,
            }),
          }).catch(() => null)
        )
    );

    return expiresAt;
  },

  /** 2. تنفيذ الطلب الموحد + التجزئة للتجار + إصدار طلب الدفع وأول إيصال */
  async executeFullCheckout(
    input: ExecuteCheckoutInput
  ): Promise<CompletePaymentBundle> {
    const now = new Date().toISOString();
    const year = new Date().getFullYear();
    const guestToken = input.userId ? null : getOrCreateGuestCartToken();
    const orderNumber = `ORD-${year}-${Math.floor(100000 + Math.random() * 900000)}`;
    const requestNumber = `PAY-${year}-${Math.floor(100000 + Math.random() * 900000)}`;
    const pickupCode = String(Math.floor(1000 + Math.random() * 9000));

    const gov = YEMEN_GOVERNORATES.find(
      (g) => g.id === input.delivery.governorateId
    );
    const checkoutType = input.items.some(
      (i) => i.source_type === 'rfq_quote_item'
    )
      ? 'rfq_award'
      : 'instant';

    // أ) إنشاء الفاتورة الموحدة للعميل (customer_orders)
    const order = await apiRequest<CustomerOrderRecord>(
      API_ENDPOINTS.customerOrders,
      {
        method: 'POST',
        body: JSON.stringify({
          user_id: input.userId,
          guest_session_token: guestToken,
          order_number: orderNumber,
          grand_total_yer: input.grandTotalYer,
          total_tax_amount_yer: input.vatAmountYer,
          payment_method: input.payment.channel,
          checkout_type: checkoutType,
          buyer_mode: input.buyerMode,
          delivery_method: input.delivery.method,
          recipient_name: input.delivery.recipientName,
          primary_phone: input.delivery.primaryPhone,
          backup_phone: input.delivery.backupPhone || null,
          governorate: gov?.nameAr ?? input.delivery.governorateId,
          district: input.delivery.district,
          nearest_landmark:
            input.delivery.method === 'store_pickup'
              ? 'استلام مباشر من فرع المتجر'
              : input.delivery.nearestLandmark,
          delivery_notes: input.delivery.notes || null,
          pickup_verification_code: pickupCode,
          created_at: now,
        }),
      }
    );

    // ب) تحديد المبلغ المدفوع الآن وحالة المطالبة (يدعم الدفع الكلي والمجزأ)
    const isInstantWallet =
      input.payment.channel === 'jawali' ||
      input.payment.channel === 'onecash' ||
      input.payment.channel === 'floosak';
    const isBankTransfer = input.payment.channel === 'kuraimi_deposit';

    const submittedAmount =
      input.payment.isSplitPayment && (isInstantWallet || isBankTransfer)
        ? Math.min(
            input.grandTotalYer,
            Math.max(1000, Number(input.payment.payNowAmountYer || 0))
          )
        : input.grandTotalYer;

    const paidAmountNow =
      isInstantWallet || input.payment.channel === 'workshop_credit'
        ? submittedAmount
        : 0;
    const remainingAmount = Math.max(0, input.grandTotalYer - paidAmountNow);

    let requestStatus: PaymentRequestStatus = 'pending';
    if (input.payment.channel === 'cod') {
      requestStatus = 'cod_pending';
    } else if (input.payment.channel === 'workshop_credit') {
      requestStatus = 'credit_approved';
    } else if (isBankTransfer) {
      requestStatus = 'awaiting_verification';
    } else if (isInstantWallet) {
      requestStatus = remainingAmount === 0 ? 'paid' : 'partially_paid';
    }

    // ج) إنشاء الطلبات الفرعية للتجار (vendor_sub_orders) + البنود (order_items)
    const groupedByStore = new Map<string, EnrichedCartItemView[]>();
    for (const item of input.items) {
      const sId = String(item.store_id);
      const list = groupedByStore.get(sId) ?? [];
      list.push(item);
      groupedByStore.set(sId, list);
    }

    const perStoreShipping =
      groupedByStore.size > 0
        ? Math.round(input.shippingTotalYer / groupedByStore.size)
        : 0;

    const vendorInitialStatus =
      requestStatus === 'awaiting_verification' ||
      requestStatus === 'partially_paid'
        ? 'awaiting_payment'
        : 'preparing';

    const subOrders: CompletePaymentBundle['subOrders'] = [];

    for (const [storeId, storeItems] of groupedByStore.entries()) {
      const storeSubTotal = storeItems.reduce((sum, item) => {
        const unit =
          input.buyerMode === 'b2b' && item.b2bUnitPriceYer
            ? item.b2bUnitPriceYer
            : item.currentUnitPriceYer;
        return sum + unit * Number(item.quantity || 1);
      }, 0);

      const platformCommission = Math.round(
        storeSubTotal * PLATFORM_COMMISSION_RATE
      );
      const netVendorPayout =
        storeSubTotal + perStoreShipping - platformCommission;

      const subOrder = await apiRequest<VendorSubOrderRecord>(
        API_ENDPOINTS.vendorSubOrders,
        {
          method: 'POST',
          body: JSON.stringify({
            customer_order_id: order.id,
            store_id: storeId,
            store_name: `متجر غيار المعتمد #${storeId}`,
            sub_total_yer: storeSubTotal,
            shipping_fee_yer: perStoreShipping,
            platform_commission: platformCommission,
            net_vendor_payout: netVendorPayout,
            shipping_provider:
              input.delivery.method === 'store_pickup'
                ? 'استلام مباشر من المتجر'
                : input.delivery.method === 'intercity_cargo'
                ? 'شحن مكاتب النقل للمحافظات'
                : 'مندوب غيار السريع',
            tracking_number: `TRK-${storeId}-${Math.floor(10000 + Math.random() * 90000)}`,
            vendor_status: vendorInitialStatus,
            created_at: now,
          }),
        }
      );

      const createdItems = await Promise.all(
        storeItems.map((item) => {
          const unitPrice =
            input.buyerMode === 'b2b' && item.b2bUnitPriceYer
              ? item.b2bUnitPriceYer
              : item.currentUnitPriceYer;
          const isFitmentVerified = Boolean(
            item.vehicle_config_id != null ||
              item.source_type === 'rfq_quote_item'
          );

          return apiRequest<OrderItemRecord>(API_ENDPOINTS.orderItems, {
            method: 'POST',
            body: JSON.stringify({
              sub_order_id: subOrder.id,
              inventory_id: item.inventory_id,
              part_name: item.partName,
              oem_number: item.oemNumber,
              quantity: Number(item.quantity || 1),
              unit_price_yer: unitPrice,
              is_fitment_verified: isFitmentVerified,
              security_seal_code: makeSealCode(storeId),
            }),
          });
        })
      );

      subOrders.push({ ...subOrder, items: createdItems });

      // تحديث رصيد الضمان المعلّق في (vendor_wallets) القائمة
      const wallets = await apiRequest<any[]>(
        `${API_ENDPOINTS.vendorWallets}?store_id=${encodeURIComponent(storeId)}`,
        { method: 'GET' }
      ).catch(() => []);

      if (Array.isArray(wallets) && wallets.length > 0) {
        const w = wallets[0];
        await apiRequest(`${API_ENDPOINTS.vendorWallets}/${w.id}`, {
          method: 'PATCH',
          body: JSON.stringify({
            pending_escrow_yer:
              Number(w.pending_escrow_yer || 0) + netVendorPayout,
            total_commission_paid_yer:
              Number(w.total_commission_paid_yer || 0) + platformCommission,
            updated_at: now,
          }),
        }).catch(() => null);
      } else {
        await apiRequest(API_ENDPOINTS.vendorWallets, {
          method: 'POST',
          body: JSON.stringify({
            store_id: storeId,
            pending_escrow_yer: netVendorPayout,
            available_balance_yer: 0,
            total_commission_paid_yer: platformCommission,
            updated_at: now,
          }),
        }).catch(() => null);
      }
    }

    // د) إنشاء مطالبة السداد الرسمية في (payment_requests)
    const paymentRequest = await apiRequest<PaymentRequestRecord>(
      API_ENDPOINTS.paymentRequests,
      {
        method: 'POST',
        body: JSON.stringify({
          request_number: requestNumber,
          customer_order_id: order.id,
          order_number: orderNumber,
          user_id: input.userId,
          guest_session_token: guestToken,
          payment_channel: input.payment.channel,
          amount_yer: input.grandTotalYer,
          paid_amount_yer: paidAmountNow,
          remaining_amount_yer: remainingAmount,
          status: requestStatus,
          expires_at: new Date(Date.now() + 2 * 60 * 60 * 1000).toISOString(),
          created_at: now,
          updated_at: now,
        }),
      }
    );

    // هـ) تسجيل إيصال السداد الأول في (payment_receipts) للقنوات الإلكترونية والبنكية
    const receipts: PaymentReceiptRecord[] = [];
    if (isInstantWallet || isBankTransfer) {
      const receipt = await apiRequest<PaymentReceiptRecord>(
        API_ENDPOINTS.paymentReceipts,
        {
          method: 'POST',
          body: JSON.stringify({
            payment_request_id: paymentRequest.id,
            customer_order_id: order.id,
            payment_channel: input.payment.channel,
            receipt_number: isInstantWallet
              ? input.payment.walletPurchaseCode
              : input.payment.transferReference,
            transferred_amount_yer: submittedAmount,
            payer_phone:
              input.payment.walletPhone || input.delivery.primaryPhone,
            sender_name: input.payment.senderName || input.delivery.recipientName,
            receipt_image_url: input.payment.receiptImageDataUrl,
            verification_status: isInstantWallet ? 'approved' : 'pending_review',
            rejection_reason: null,
            created_at: now,
          }),
        }
      );
      receipts.push(receipt);
    }

    // و) تسجيل الحركة المالية في (payment_transactions)
    await apiRequest(API_ENDPOINTS.walletLedgerTransactions, {
      method: 'POST',
      body: JSON.stringify({
        payment_request_id: paymentRequest.id,
        customer_order_id: order.id,
        sub_order_id: null,
        transaction_type: isInstantWallet
          ? 'escrow_hold'
          : input.payment.channel === 'workshop_credit'
          ? 'credit_charge'
          : input.payment.channel === 'cod'
          ? 'cod_scheduled'
          : 'deposit_submitted',
        amount_yer: submittedAmount,
        notes: `مطالبة ${requestNumber} للطلب ${orderNumber} (${input.payment.channel})`,
        created_at: now,
      }),
    }).catch(() => null);

    // ز) تفريغ البنود المشتراة من السلة النشطة
    await Promise.all(
      input.items.map((item) => CartService.removeCartItem(item.id))
    );

    return { order, subOrders, paymentRequest, receipts };
  },

  /** 3. رفع إيصال إضافي (للدفع المجزأ) أو إيصال بديل (بعد رفض سند سابق) لنفس طلب الدفع */
  async submitAdditionalReceipt(
    input: SubmitReceiptInput
  ): Promise<{
    receipt: PaymentReceiptRecord;
    updatedRequest: PaymentRequestRecord;
  }> {
    const now = new Date().toISOString();
    const isInstantWallet =
      input.channel === 'jawali' ||
      input.channel === 'onecash' ||
      input.channel === 'floosak';

    const receipt = await apiRequest<PaymentReceiptRecord>(
      API_ENDPOINTS.paymentReceipts,
      {
        method: 'POST',
        body: JSON.stringify({
          payment_request_id: input.paymentRequest.id,
          customer_order_id: input.paymentRequest.customer_order_id,
          payment_channel: input.channel,
          receipt_number: input.receiptNumber,
          transferred_amount_yer: input.amountYer,
          payer_phone: input.payerPhone,
          sender_name: input.senderName || null,
          receipt_image_url: input.receiptImageUrl ?? null,
          verification_status: isInstantWallet ? 'approved' : 'pending_review',
          rejection_reason: null,
          created_at: now,
        }),
      }
    );

    const nextPaid = isInstantWallet
      ? Math.min(
          input.paymentRequest.amount_yer,
          Number(input.paymentRequest.paid_amount_yer || 0) + input.amountYer
        )
      : Number(input.paymentRequest.paid_amount_yer || 0);

    const nextRemaining = Math.max(
      0,
      Number(input.paymentRequest.amount_yer) - nextPaid
    );

    const nextStatus: PaymentRequestStatus = isInstantWallet
      ? nextRemaining === 0
        ? 'paid'
        : 'partially_paid'
      : 'awaiting_verification';

    const updatedRequest = await apiRequest<PaymentRequestRecord>(
      `${API_ENDPOINTS.paymentRequests}/${input.paymentRequest.id}`,
      {
        method: 'PATCH',
        body: JSON.stringify({
          paid_amount_yer: nextPaid,
          remaining_amount_yer: nextRemaining,
          status: nextStatus,
          updated_at: now,
        }),
      }
    );

    // إذا اكتمل السداد الفوري نحدّث حالة الطلبات الفرعية للتجار إلى preparing
    if (nextStatus === 'paid') {
      const subs = await apiRequest<VendorSubOrderRecord[]>(
        `${API_ENDPOINTS.vendorSubOrders}?customer_order_id=${encodeURIComponent(
          String(input.paymentRequest.customer_order_id)
        )}`,
        { method: 'GET' }
      ).catch(() => []);

      await Promise.all(
        (Array.isArray(subs) ? subs : []).map((sub) =>
          apiRequest(`${API_ENDPOINTS.vendorSubOrders}/${sub.id}`, {
            method: 'PATCH',
            body: JSON.stringify({ vendor_status: 'preparing' }),
          }).catch(() => null)
        )
      );
    }

    await apiRequest(API_ENDPOINTS.payoutRequests, {
      method: 'POST',
      body: JSON.stringify({
        payment_request_id: input.paymentRequest.id,
        customer_order_id: input.paymentRequest.customer_order_id,
        sub_order_id: null,
        transaction_type: isInstantWallet ? 'escrow_hold' : 'deposit_submitted',
        amount_yer: input.amountYer,
        notes: `إيصال إضافي ${input.receiptNumber} عبر ${input.channel}`,
        created_at: now,
      }),
    }).catch(() => null);

    return { receipt, updatedRequest };
  },

  /** 4. جلب تفاصيل طلب دفع كامل (الفاتورة + الطلبات الفرعية + كل الإيصالات) لصفحة /payments/[requestId] */
  async getPaymentBundleByRequestId(
    requestId: string | number
  ): Promise<CompletePaymentBundle | null> {
    const paymentRequest = await apiRequest<PaymentRequestRecord>(
      `${API_ENDPOINTS.paymentRequests}/${encodeURIComponent(String(requestId))}`,
      { method: 'GET' }
    ).catch(() => null);

    if (!paymentRequest) return null;

    const [order, rawSubs, receipts, allItems] = await Promise.all([
      apiRequest<CustomerOrderRecord>(
        `${API_ENDPOINTS.customerOrders}/${encodeURIComponent(
          String(paymentRequest.customer_order_id)
        )}`,
        { method: 'GET' }
      ),
      apiRequest<VendorSubOrderRecord[]>(
        `${API_ENDPOINTS.vendorSubOrders}?customer_order_id=${encodeURIComponent(
          String(paymentRequest.customer_order_id)
        )}`,
        { method: 'GET' }
      ),
      apiRequest<PaymentReceiptRecord[]>(
        `${API_ENDPOINTS.paymentReceipts}?payment_request_id=${encodeURIComponent(
          String(paymentRequest.id)
        )}`,
        { method: 'GET' }
      ),
      apiRequest<OrderItemRecord[]>(API_ENDPOINTS.orderItems, {
        method: 'GET',
      }),
    ]);

    const safeItems = Array.isArray(allItems) ? allItems : [];
    const subOrders = (Array.isArray(rawSubs) ? rawSubs : []).map((sub) => ({
      ...sub,
      items: safeItems.filter((i) => String(i.sub_order_id) === String(sub.id)),
    }));

    return {
      order,
      subOrders,
      paymentRequest,
      receipts: Array.isArray(receipts) ? receipts : [],
    };
  },
};