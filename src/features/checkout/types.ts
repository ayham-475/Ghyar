export type BuyerMode = 'b2c' | 'b2b';
export type CheckoutType = 'instant' | 'rfq_award';
export type DeliveryMethod = 'city_courier' | 'intercity_cargo' | 'store_pickup';

export type YemenPaymentChannel =
  | 'jawali'
  | 'onecash'
  | 'floosak'
  | 'kuraimi_deposit'
  | 'cod'
  | 'workshop_credit';

export type PaymentRequestStatus =
  | 'pending'
  | 'partially_paid'
  | 'awaiting_verification'
  | 'paid'
  | 'cod_pending'
  | 'credit_approved'
  | 'expired';

export type ReceiptVerificationStatus =
  | 'pending_review'
  | 'approved'
  | 'rejected';

export interface CustomerOrderRecord {
  id: string | number;
  user_id: string | number | null;
  guest_session_token: string | null;
  order_number: string;
  grand_total_yer: number;
  total_tax_amount_yer: number;
  payment_method: YemenPaymentChannel;
  checkout_type: CheckoutType;
  buyer_mode: BuyerMode;
  delivery_method: DeliveryMethod;
  recipient_name: string;
  primary_phone: string;
  backup_phone: string | null;
  governorate: string;
  district: string;
  nearest_landmark: string;
  delivery_notes: string | null;
  pickup_verification_code: string;
  created_at: string;
}

export interface VendorSubOrderRecord {
  id: string | number;
  customer_order_id: string | number;
  store_id: string | number;
  store_name: string;
  sub_total_yer: number;
  shipping_fee_yer: number;
  platform_commission: number;
  net_vendor_payout: number;
  shipping_provider: string;
  tracking_number: string;
  vendor_status: 'awaiting_payment' | 'preparing' | 'shipped' | 'delivered';
  created_at: string;
}

export interface OrderItemRecord {
  id: string | number;
  sub_order_id: string | number;
  inventory_id: string | number | null;
  part_name: string;
  oem_number: string;
  quantity: number;
  unit_price_yer: number;
  is_fitment_verified: boolean;
  security_seal_code: string;
}

export interface PaymentRequestRecord {
  id: string | number;
  request_number: string;
  customer_order_id: string | number;
  order_number: string;
  user_id: string | number | null;
  guest_session_token: string | null;
  payment_channel: YemenPaymentChannel;
  amount_yer: number;
  paid_amount_yer: number;
  remaining_amount_yer: number;
  status: PaymentRequestStatus;
  expires_at: string;
  created_at: string;
  updated_at: string;
}

export interface PaymentReceiptRecord {
  id: string | number;
  payment_request_id: string | number;
  customer_order_id: string | number;
  payment_channel: YemenPaymentChannel;
  receipt_number: string;
  transferred_amount_yer: number;
  payer_phone: string;
  sender_name: string | null;
  receipt_image_url: string | null;
  verification_status: ReceiptVerificationStatus;
  rejection_reason: string | null;
  created_at: string;
}

export interface DeliveryFormState {
  method: DeliveryMethod;
  recipientName: string;
  primaryPhone: string;
  backupPhone: string;
  governorateId: string;
  district: string;
  nearestLandmark: string;
  notes: string;
}

export interface PaymentFormState {
  channel: YemenPaymentChannel;
  isSplitPayment: boolean;
  payNowAmountYer: number;
  walletPhone: string;
  walletPurchaseCode: string;
  transferReference: string;
  senderName: string;
  receiptImageDataUrl: string | null;
}

export interface CompletePaymentBundle {
  order: CustomerOrderRecord;
  subOrders: Array<VendorSubOrderRecord & { items: OrderItemRecord[] }>;
  paymentRequest: PaymentRequestRecord;
  receipts: PaymentReceiptRecord[];
}