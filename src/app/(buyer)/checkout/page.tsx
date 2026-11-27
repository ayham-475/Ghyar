'use client';

import React, { Suspense, useEffect, useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useAuthSession } from '../../../Hooks/UseContext/useAuthSession';
import { useToast } from '../../../Hooks/UseContext/useToast';
import {
  CartService,
  EnrichedCartItemView,
} from '../../../features/cart/services/cart.services';
import { CheckoutFinalReviewStep } from '../../../features/checkout/components/CheckoutFinalReviewStep';
import {
  CheckoutHeaderBar,
  CheckoutWizardStep,
} from '../../../features/checkout/components/CheckoutHeaderBar';
import { CheckoutPolicySidebar } from '../../../features/checkout/components/CheckoutPolicySidebar';
import { PaymentReceiptHub } from '../../../features/checkout/components/PaymentReceiptHub';
import { YemenPaymentStep } from '../../../features/checkout/components/YemenPaymentStep';
import { YemenShippingStep } from '../../../features/checkout/components/YemenShippingStep';
import { YEMEN_GOVERNORATES } from '../../../features/checkout/data/yemenPaymentConfig';
import { PaymentCheckoutService } from '../../../features/checkout/services/paymentCheckout.service';
import {
  BuyerMode,
  CompletePaymentBundle,
  DeliveryFormState,
  PaymentFormState,
} from '../../../features/checkout/types';

function CheckoutView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, isLoading: isAuthLoading } = useAuthSession();
  const { toast } = useToast();

  const cartType =
    searchParams.get('cartType') === 'express_checkout'
      ? 'express_checkout'
      : 'standard';
  const buyerMode: BuyerMode = searchParams.get('mode') === 'b2b' ? 'b2b' : 'b2c';

  const [currentStep, setCurrentStep] = useState<CheckoutWizardStep>(1);
  const [maxUnlockedStep, setMaxUnlockedStep] = useState<CheckoutWizardStep>(1);

  const [items, setItems] = useState<EnrichedCartItemView[]>([]);
  const [expiresAtIso, setExpiresAtIso] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedBundle, setCompletedBundle] =
    useState<CompletePaymentBundle | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [delivery, setDelivery] = useState<DeliveryFormState>({
    method: 'city_courier',
    recipientName: '',
    primaryPhone: '',
    backupPhone: '',
    governorateId: 'sanaa',
    district: YEMEN_GOVERNORATES[0].districts[0],
    nearestLandmark: '',
    notes: '',
  });

  const [payment, setPayment] = useState<PaymentFormState>({
    channel: buyerMode === 'b2b' ? 'workshop_credit' : 'jawali',
    isSplitPayment: false,
    payNowAmountYer: 0,
    walletPhone: '',
    walletPurchaseCode: '',
    transferReference: '',
    senderName: '',
    receiptImageDataUrl: null,
  });

  useEffect(() => {
    if (!user) return;
    const u = user as { full_name?: string; name?: string; phone?: string };
    setDelivery((prev) => ({
      ...prev,
      recipientName: prev.recipientName || u.full_name || u.name || '',
      primaryPhone: prev.primaryPhone || u.phone || '',
    }));
    setPayment((prev) => ({
      ...prev,
      walletPhone: prev.walletPhone || u.phone || '',
    }));
  }, [user]);

  useEffect(() => {
    if (isAuthLoading) return;
    let active = true;

    async function load() {
      setIsLoading(true);
      try {
        const res = await CartService.getUserCartWithProducts(
          user?.id ?? null,
          cartType
        );
        if (!active) return;

        if (res.selectedItems.length === 0) {
          toast.error('يرجى تحديد قطعة واحدة على الأقل في السلة');
          router.replace('/cart');
          return;
        }

        setItems(res.selectedItems);
        const exp = await PaymentCheckoutService.createAtomicReservations(
          user?.id ?? null,
          res.selectedItems
        );
        if (active) setExpiresAtIso(exp);
      } catch {
        toast.error('تعذر تجهيز صفحة الدفع');
      } finally {
        if (active) setIsLoading(false);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [user?.id, isAuthLoading, cartType, router, toast]);

  const summary = useMemo(() => {
    const storeMap = new Map<
      string,
      { storeId: string; itemsCount: number; subTotal: number }
    >();
    let subTotalYer = 0;
    let b2bSavingsYer = 0;
    let totalUnits = 0;
    let verifiedPartsCount = 0;

    for (const item of items) {
      const sId = String(item.store_id);
      const qty = Number(item.quantity || 1);
      const regular = item.currentUnitPriceYer;
      const effective =
        buyerMode === 'b2b' && item.b2bUnitPriceYer
          ? item.b2bUnitPriceYer
          : regular;

      const line = effective * qty;
      subTotalYer += line;
      totalUnits += qty;
      if (
        item.vehicle_config_id != null ||
        item.source_type === 'rfq_quote_item'
      ) {
        verifiedPartsCount += qty;
      }
      if (buyerMode === 'b2b' && item.b2bUnitPriceYer) {
        b2bSavingsYer += Math.max(0, regular - item.b2bUnitPriceYer) * qty;
      }

      const prev = storeMap.get(sId);
      if (prev) {
        prev.itemsCount += qty;
        prev.subTotal += line;
      } else {
        storeMap.set(sId, { storeId: sId, itemsCount: qty, subTotal: line });
      }
    }

    const gov =
      YEMEN_GOVERNORATES.find((g) => g.id === delivery.governorateId) ??
      YEMEN_GOVERNORATES[0];

    const shippingTotalYer =
      delivery.method === 'store_pickup'
        ? 0
        : subTotalYer >= 50000 && gov.isMainHub
        ? 0
        : gov.shippingFeeYer * Math.max(1, storeMap.size);

    const vatAmountYer = Math.round(subTotalYer * 0.05);
    const grandTotalYer = subTotalYer + shippingTotalYer + vatAmountYer;

    return {
      storeGroups: Array.from(storeMap.values()),
      totalUnits,
      verifiedPartsCount,
      subTotalYer,
      b2bSavingsYer,
      shippingTotalYer,
      vatAmountYer,
      grandTotalYer,
    };
  }, [items, buyerMode, delivery.method, delivery.governorateId]);

  // التحقق من المرحلة الأولى قبل السماح بالانتقال للمرحلة الثانية
  const validateStep1 = (): boolean => {
    const next: Record<string, string> = {};
    const phoneRegex = /^(77|78|71|73|70)\d{7}$/;

    if (!delivery.recipientName.trim()) {
      next.recipientName = 'يرجى إدخال اسم المستلم أو الورشة';
    }
    if (!phoneRegex.test(delivery.primaryPhone.trim())) {
      next.primaryPhone = 'أدخل رقم جوال يمني صحيح (9 أرقام يبدأ بـ 77/78/71/73/70)';
    }
    if (delivery.method !== 'store_pickup' && !delivery.nearestLandmark.trim()) {
      next.nearestLandmark = 'أدخل أقرب معلم بارز لتسهيل وصول المندوب';
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // التحقق من المرحلة الثانية قبل السماح بالانتقال للمرحلة الثالثة
  const validateStep2 = (): boolean => {
    const next: Record<string, string> = {};
    const phoneRegex = /^(77|78|71|73|70)\d{7}$/;

    if (
      payment.channel === 'jawali' ||
      payment.channel === 'onecash' ||
      payment.channel === 'floosak'
    ) {
      if (!phoneRegex.test(payment.walletPhone.trim())) {
        next.walletPhone = 'أدخل رقم المحفظة اليمني الصحيح (9 أرقام)';
      }
      if (payment.walletPurchaseCode.trim().length < 4) {
        next.walletPurchaseCode = 'أدخل كود الشراء المُولّد من تطبيق المحفظة';
      }
    }

    if (payment.channel === 'kuraimi_deposit') {
      if (payment.transferReference.trim().length < 4) {
        next.transferReference = 'أدخل رقم السند أو الإشعار البنكي';
      }
      if (!payment.senderName.trim()) {
        next.senderName = 'أدخل اسم المودِع للمطابقة';
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const goToStep = (step: CheckoutWizardStep) => {
    setErrors({});
    setCurrentStep(step);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCompleteStep1 = () => {
    if (!validateStep1()) {
      toast.error('يرجى استكمال بيانات الاستلام والعنوان أولاً');
      return;
    }
    setMaxUnlockedStep((prev) => (prev < 2 ? 2 : prev));
    goToStep(2);
  };

  const handleCompleteStep2 = () => {
    if (!validateStep2()) {
      toast.error('يرجى استكمال بيانات الدفع والسند أولاً');
      return;
    }
    setMaxUnlockedStep(3);
    goToStep(3);
  };

  const handleFinalConfirm = async () => {
    if (!validateStep1() || !validateStep2()) return;

    setIsSubmitting(true);
    try {
      const bundle = await PaymentCheckoutService.executeFullCheckout({
        userId: user?.id ?? null,
        buyerMode,
        items,
        delivery,
        payment: {
          ...payment,
          payNowAmountYer: payment.isSplitPayment
            ? payment.payNowAmountYer
            : summary.grandTotalYer,
        },
        subTotalYer: summary.subTotalYer,
        shippingTotalYer: summary.shippingTotalYer,
        vatAmountYer: summary.vatAmountYer,
        grandTotalYer: summary.grandTotalYer,
      });

      setCompletedBundle(bundle);
      toast.success(`تم إصدار الطلب ${bundle.order.order_number} بنجاح`);
    } catch {
      toast.error('تعذر إتمام العملية، تأكد من تشغيل json-server');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3 text-slate-600">
        <Loader2 className="w-9 h-9 animate-spin text-[#0057FF]" />
        <p className="text-sm font-black">
          جاري تأمين وحجز القطع وتجهيز خطوات الدفع...
        </p>
      </div>
    );
  }

  if (completedBundle) {
    return (
      <main className="min-h-screen bg-[#F8FAFC] py-6 px-4">
        <PaymentReceiptHub initialBundle={completedBundle} />
      </main>
    );
  }

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8FAFC] pb-14 pt-4 sm:pt-6"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-6">
        <CheckoutHeaderBar
          currentStep={currentStep}
          maxUnlockedStep={maxUnlockedStep}
          onStepSelect={goToStep}
          expiresAtIso={expiresAtIso}
          itemsCount={summary.totalUnits}
          storesCount={summary.storeGroups.length}
          buyerMode={buyerMode}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* عرض واجهة واحدة فقط حسب المرحلة النشطة */}
          <div className="lg:col-span-8">
            {currentStep === 1 && (
              <YemenShippingStep
                delivery={delivery}
                onChange={(patch) => setDelivery((p) => ({ ...p, ...patch }))}
                errors={errors}
                onNextStep={handleCompleteStep1}
              />
            )}

            {currentStep === 2 && (
              <YemenPaymentStep
                buyerMode={buyerMode}
                delivery={delivery}
                grandTotalYer={summary.grandTotalYer}
                payment={payment}
                onChange={(patch) => setPayment((p) => ({ ...p, ...patch }))}
                errors={errors}
                onPrevStep={() => goToStep(1)}
                onNextStep={handleCompleteStep2}
              />
            )}

            {currentStep === 3 && (
              <CheckoutFinalReviewStep
                buyerMode={buyerMode}
                items={items}
                delivery={delivery}
                payment={payment}
                grandTotalYer={summary.grandTotalYer}
                isSubmitting={isSubmitting}
                onEditStep={(step) => goToStep(step)}
                onConfirmOrder={handleFinalConfirm}
              />
            )}
          </div>

          {/* ملخص الفاتورة الموحدة الجانبي */}
          <div className="lg:col-span-4">
            <CheckoutPolicySidebar
              buyerMode={buyerMode}
              totalUnits={summary.totalUnits}
              verifiedPartsCount={summary.verifiedPartsCount}
              storeGroups={summary.storeGroups}
              subTotalYer={summary.subTotalYer}
              b2bSavingsYer={summary.b2bSavingsYer}
              shippingTotalYer={summary.shippingTotalYer}
              vatAmountYer={summary.vatAmountYer}
              grandTotalYer={summary.grandTotalYer}
              payNowAmountYer={
                payment.isSplitPayment
                  ? payment.payNowAmountYer
                  : summary.grandTotalYer
              }
              isSplitPayment={payment.isSplitPayment}
            />
          </div>
        </div>
      </div>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[70vh] flex items-center justify-center">
          <Loader2 className="w-8 h-8 animate-spin text-[#0057FF]" />
        </div>
      }
    >
      <CheckoutView />
    </Suspense>
  );
}