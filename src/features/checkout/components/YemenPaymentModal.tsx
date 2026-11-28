'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Eye,
  EyeOff,
  Hash,
  ImagePlus,
  KeyRound,
  Layers,
  Loader2,
  Lock,
  Phone,
  ShieldCheck,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import {
  OrderDraftDetails,
  PaymentModalDraft,
  YEMEN_PAYMENT_PROVIDERS,
  YemenPaymentChannel,
} from '../types';

interface YemenPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  isWorkshop: boolean;
  grandTotalYer: number;
  orderDraft: OrderDraftDetails;
  payment: PaymentModalDraft;
  onPaymentChange: (patch: Partial<PaymentModalDraft>) => void;
}

type ModalPhase = 'select_and_fill' | 'wallet_password' | 'success';

/** شعار مخصص أنيق لكل محفظة/بنك يمني بألوان هويتها */
function ProviderBrandLogo({
  id,
  brandColor,
}: {
  id: YemenPaymentChannel;
  brandColor: string;
}) {
  switch (id) {
    case 'jawali':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
          <rect width="36" height="36" rx="10" fill={brandColor} />
          <path
            d="M22.5 11.5V20.5C22.5 23.2 20.4 25 17.5 25C15.2 25 13.5 23.8 13 22"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <circle cx="15" cy="14" r="2.2" fill="#FDE047" />
        </svg>
      );
    case 'onecash':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
          <rect width="36" height="36" rx="10" fill={brandColor} />
          <text
            x="18"
            y="23"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="14"
            fontWeight="900"
            fontFamily="sans-serif"
          >
            1C
          </text>
        </svg>
      );
    case 'floosak':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
          <rect width="36" height="36" rx="10" fill={brandColor} />
          <path
            d="M14 25V11.5H23.5M14 18H21"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="23.5" cy="23" r="2.2" fill="#BAE6FD" />
        </svg>
      );
    case 'mahfazati':
      return (
        <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none">
          <rect width="36" height="36" rx="10" fill={brandColor} />
          <rect
            x="10"
            y="12"
            width="16"
            height="12"
            rx="3"
            stroke="#FFFFFF"
            strokeWidth="2.2"
          />
          <circle cx="22" cy="18" r="1.8" fill="#FFFFFF" />
        </svg>
      );
    case 'kuraimi_deposit':
      return (
        <div
          style={{ backgroundColor: brandColor }}
          className="w-8 h-8 rounded-[10px] text-white flex items-center justify-center"
        >
          <Building2 className="w-4 h-4" />
        </div>
      );
    case 'workshop_credit':
      return (
        <div
          style={{ backgroundColor: brandColor }}
          className="w-8 h-8 rounded-[10px] text-white flex items-center justify-center"
        >
          <Wrench className="w-4 h-4" />
        </div>
      );
    default:
      return (
        <div
          style={{ backgroundColor: brandColor }}
          className="w-8 h-8 rounded-[10px] text-white flex items-center justify-center"
        >
          <Banknote className="w-4 h-4" />
        </div>
      );
  }
}

export const YemenPaymentModal = ({
  isOpen,
  onClose,
  isWorkshop,
  grandTotalYer,
  orderDraft,
  payment,
  onPaymentChange,
}: YemenPaymentModalProps) => {
  const [phase, setPhase] = useState<ModalPhase>('select_and_fill');
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [showWalletPassword, setShowWalletPassword] = useState(false);
  const [isVerifyingPassword, setIsVerifyingPassword] = useState(false);
  const [modalErrors, setModalErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const visibleProviders = YEMEN_PAYMENT_PROVIDERS.filter((p) =>
    p.id === 'workshop_credit' ? isWorkshop : true
  );

  const activeProvider =
    visibleProviders.find((p) => p.id === payment.channel) ??
    visibleProviders[0];

  const amountDueNow =
    payment.isSplitPayment && activeProvider.supportsSplit
      ? payment.payNowAmountYer
      : grandTotalYer;

  const handleReceiptImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    onPaymentChange({ receiptPreviewUrl: URL.createObjectURL(file) });
  };

  // خطوة 1: الضغط على "تأكيد الدفع"
  const handleProceedFromForm = () => {
    const nextErrors: Record<string, string> = {};
    const phoneRegex = /^(77|78|71|73|70)\d{7}$/;

    if (activeProvider.kind === 'wallet') {
      if (!phoneRegex.test(payment.walletPhone.trim())) {
        nextErrors.walletPhone = 'أدخل رقم المحفظة اليمني الصحيح (9 أرقام)';
      }
      if (payment.walletPurchaseCode.trim().length < 4) {
        nextErrors.walletPurchaseCode = 'أدخل كود الشراء المُولّد من التطبيق';
      }
      setModalErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;

      // الانتقال لمرحلة إدخال كلمة سر المحفظة
      onPaymentChange({ walletPassword: '' });
      setPhase('wallet_password');
      return;
    }

    if (activeProvider.kind === 'bank') {
      if (payment.bankReceiptNumber.trim().length < 4) {
        nextErrors.bankReceiptNumber = 'أدخل رقم السند أو الإشعار البنكي';
      }
      if (!payment.bankSenderName.trim()) {
        nextErrors.bankSenderName = 'أدخل اسم المودِع للمطابقة';
      }
      setModalErrors(nextErrors);
      if (Object.keys(nextErrors).length > 0) return;

      setPhase('success');
      return;
    }

    // الدفع عند الاستلام أو آجل الورشة
    setPhase('success');
  };

  // خطوة 2: التحقق من كلمة سر المحفظة لإتمام الخصم ونجاح العملية
  const handleSubmitWalletPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (payment.walletPassword.trim().length < 4) {
      setModalErrors({
        walletPassword: 'يرجى إدخال كلمة سر المحفظة الصحيحة (4 خانات فأكثر)',
      });
      return;
    }

    setModalErrors({});
    setIsVerifyingPassword(true);
    setTimeout(() => {
      setIsVerifyingPassword(false);
      setPhase('success');
    }, 650);
  };

  const handleCloseModal = () => {
    setPhase('select_and_fill');
    setModalErrors({});
    setShowWalletPassword(false);
    onPaymentChange({ walletPassword: '' });
    onClose();
  };

  return (
    <div
      dir="rtl"
      onClick={handleCloseModal}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-2xl max-h-[92vh] rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* ==================== المرحلة 3: إيصال نجاح العملية ==================== */}
        {phase === 'success' && (
          <>
            <div className="bg-[#0A1128] text-white p-6 text-center relative space-y-2.5">
              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="إغلاق"
                className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
              </div>

              <h3 className="text-lg sm:text-xl font-black">
                تمت عملية الدفع وتأكيد الطلب بنجاح!
              </h3>
              <p className="text-xs text-slate-300">
                تم خصم المبلغ وحجزه في ضمان المنصة وإشعار المتجر للتجهيز الفوري
              </p>

              <div
                dir="ltr"
                className="inline-block px-4 py-1.5 rounded-xl bg-white/10 border border-white/15 font-mono text-sm font-black text-[#FDE047]"
              >
                ORD-2026-841920
              </div>
            </div>

            <div className="p-6 space-y-4 overflow-y-auto">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-black text-slate-900">
                      رمز تأكيد الاستلام السري (PIN)
                    </p>
                    <p className="text-[11px] text-slate-600 mt-0.5">
                      أعطِ هذا الرمز للمندوب فقط بعد استلام القطع وفحص الختم
                      الأمني
                    </p>
                  </div>
                </div>
                <span
                  dir="ltr"
                  className="text-xl font-mono font-black tracking-widest bg-white px-3.5 py-1.5 rounded-xl border border-amber-200 text-amber-900"
                >
                  4829
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
                  <span className="text-slate-400 block">المستلم والهاتف</span>
                  <p className="font-black text-slate-900">
                    {orderDraft.recipientName}
                  </p>
                  <p dir="ltr" className="font-mono text-slate-600 text-right">
                    {orderDraft.primaryPhone}
                  </p>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1">
                  <span className="text-slate-400 block">وسيلة السداد والمبلغ</span>
                  <p className="font-black text-slate-900">
                    {activeProvider.fullName}
                  </p>
                  <p className="font-black text-emerald-700">
                    {amountDueNow.toLocaleString()} ر.ي
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="w-full h-11 rounded-xl bg-[#0A1128] hover:bg-slate-800 text-white text-xs sm:text-sm font-black cursor-pointer transition-colors"
              >
                إغلاق ومتابعة حالة الطلب
              </button>
            </div>
          </>
        )}

        {/* ==================== المرحلة 2: إدخال كلمة سر المحفظة لتأكيد الدفع ==================== */}
        {phase === 'wallet_password' && (
          <form onSubmit={handleSubmitWalletPassword} className="flex flex-col">
            <div className="px-6 py-4 bg-[#0A1128] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setModalErrors({});
                    setPhase('select_and_fill');
                  }}
                  aria-label="رجوع"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <h3 className="text-base font-black">
                  تأكيد الدفع بكلمة سر المحفظة
                </h3>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="إغلاق"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 space-y-5">
              {/* بطاقة ملخص المحفظة المختارة */}
              <div
                style={{
                  backgroundColor: activeProvider.softBg,
                  borderColor: activeProvider.borderColor,
                }}
                className="p-4 rounded-2xl border flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <ProviderBrandLogo
                    id={activeProvider.id}
                    brandColor={activeProvider.brandColor}
                  />
                  <div>
                    <p className="text-sm font-black text-slate-900">
                      {activeProvider.fullName}
                    </p>
                    <p className="text-xs font-mono text-slate-600 mt-0.5">
                      الرقم: {payment.walletPhone} • الكود:{' '}
                      {payment.walletPurchaseCode}
                    </p>
                  </div>
                </div>

                <div className="text-left shrink-0">
                  <span className="block text-[10.5px] font-bold text-slate-500">
                    المبلغ للخصم
                  </span>
                  <span
                    style={{ color: activeProvider.brandColor }}
                    className="text-base font-black"
                  >
                    {amountDueNow.toLocaleString()} ر.ي
                  </span>
                </div>
              </div>

              {/* حقل كلمة سر المحفظة */}
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-800 flex items-center gap-1.5">
                  <KeyRound className="w-4 h-4 text-slate-500" />
                  <span>أدخل كلمة سر المحفظة (الرمز السري) لإتمام الخصم *</span>
                </label>

                <div className="relative">
                  <input
                    type={showWalletPassword ? 'text' : 'password'}
                    dir="ltr"
                    autoFocus
                    value={payment.walletPassword}
                    onChange={(e) => {
                      setModalErrors({});
                      onPaymentChange({ walletPassword: e.target.value });
                    }}
                    placeholder="••••••••"
                    className={`w-full h-12 px-4 pl-12 rounded-xl border bg-slate-50 focus:bg-white outline-none font-mono text-base font-black tracking-widest text-center ${
                      modalErrors.walletPassword
                        ? 'border-rose-400'
                        : 'border-slate-300 focus:border-[#0057FF]'
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowWalletPassword((v) => !v)}
                    aria-label={
                      showWalletPassword ? 'إخفاء كلمة السر' : 'إظهار كلمة السر'
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 p-1 cursor-pointer"
                  >
                    {showWalletPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {modalErrors.walletPassword && (
                  <p className="text-xs font-bold text-rose-600">
                    {modalErrors.walletPassword}
                  </p>
                )}

                <p className="text-[11px] text-slate-500 flex items-center gap-1.5 pt-1">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    عملية مشفّرة بالكامل ولا يتم تخزين كلمة سر محفظتك لدينا
                    إطلاقاً.
                  </span>
                </p>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-end gap-2.5">
              <button
                type="button"
                disabled={isVerifyingPassword}
                onClick={() => setPhase('select_and_fill')}
                className="h-11 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
              >
                رجوع
              </button>

              <button
                type="submit"
                disabled={isVerifyingPassword}
                style={{ backgroundColor: activeProvider.brandColor }}
                className="h-11 px-7 rounded-xl text-white text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 shadow-md cursor-pointer disabled:opacity-60"
              >
                {isVerifyingPassword ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>جاري التحقق وإتمام الخصم...</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>اعتماد وإتمام الدفع</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* ==================== المرحلة 1: مربعات المحافظ والبنوك في الأعلى + حقول الإدخال في الأسفل ==================== */}
        {phase === 'select_and_fill' && (
          <>
            <div className="px-5 sm:px-6 py-4 bg-[#0A1128] text-white flex items-center justify-between gap-3 shrink-0">
              <div>
                <h2 className="text-base sm:text-lg font-black">
                  بوابة الدفع اليمنية الآمنة
                </h2>
                <p className="text-[11.5px] text-slate-300 mt-0.5 flex items-center gap-2">
                  <span>المستحق: {grandTotalYer.toLocaleString()} ر.ي</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1 text-[#FDE047]">
                    <Clock className="w-3.5 h-3.5" /> حجز القطع 15:00
                  </span>
                </p>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                aria-label="إغلاق"
                className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
              {/* 1. مربعات المحافظ والبنوك الصغيرة في الأعلى */}
              <div className="space-y-2.5">
                <label className="text-xs font-black text-slate-800 block">
                  اختر المحفظة الإلكترونية أو وسيلة السداد:
                </label>

                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                  {visibleProviders.map((prov) => {
                    const isSelected = payment.channel === prov.id;
                    return (
                      <button
                        key={prov.id}
                        type="button"
                        onClick={() => {
                          setModalErrors({});
                          onPaymentChange({
                            channel: prov.id,
                            isSplitPayment: prov.supportsSplit
                              ? payment.isSplitPayment
                              : false,
                          });
                        }}
                        style={
                          isSelected
                            ? {
                                backgroundColor: prov.softBg,
                                borderColor: prov.brandColor,
                              }
                            : undefined
                        }
                        className={`relative p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 text-center transition-all cursor-pointer ${
                          isSelected
                            ? 'shadow-sm'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70'
                        }`}
                      >
                        {isSelected && (
                          <span
                            style={{ backgroundColor: prov.brandColor }}
                            className="absolute top-2 left-2 w-4 h-4 rounded-full text-white flex items-center justify-center"
                          >
                            <Check className="w-2.5 h-2.5 stroke-[3]" />
                          </span>
                        )}

                        <ProviderBrandLogo
                          id={prov.id}
                          brandColor={prov.brandColor}
                        />

                        <span className="text-[11.5px] font-black text-slate-900 leading-tight">
                          {prov.shortName}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. لوحة مدخلات الوسيلة المختارة في الأسفل */}
              <div
                style={{ borderColor: activeProvider.borderColor }}
                className="rounded-2xl border bg-white p-4 sm:p-5 space-y-4"
              >
                {/* رأس المحفظة/الوسيلة المختارة */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <ProviderBrandLogo
                      id={activeProvider.id}
                      brandColor={activeProvider.brandColor}
                    />
                    <div>
                      <p className="text-sm font-black text-slate-900">
                        {activeProvider.fullName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {activeProvider.subtitle}
                      </p>
                    </div>
                  </div>

                  {activeProvider.supportsSplit && (
                    <label className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-700 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={payment.isSplitPayment}
                        onChange={(e) =>
                          onPaymentChange({
                            isSplitPayment: e.target.checked,
                            payNowAmountYer: e.target.checked
                              ? Math.round(grandTotalYer / 2)
                              : grandTotalYer,
                          })
                        }
                        className="w-3.5 h-3.5 rounded text-[#0057FF]"
                      />
                      <Layers className="w-3.5 h-3.5 text-[#0057FF]" />
                      <span>تجزئة الدفع</span>
                    </label>
                  )}
                </div>

                {/* مبلغ الدفعة الأولى في حال تفعيل التجزئة */}
                {payment.isSplitPayment && activeProvider.supportsSplit && (
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center gap-2.5">
                    <input
                      type="number"
                      min={1000}
                      max={grandTotalYer}
                      value={payment.payNowAmountYer}
                      onChange={(e) =>
                        onPaymentChange({
                          payNowAmountYer: Math.min(
                            grandTotalYer,
                            Math.max(0, Number(e.target.value))
                          ),
                        })
                      }
                      className="flex-1 h-9 px-3 rounded-lg border border-slate-300 bg-white font-black text-sm outline-none"
                    />
                    <span className="text-xs font-bold text-slate-600 shrink-0">
                      المتبقي لإيصال آخر:{' '}
                      <strong className="text-slate-900">
                        {Math.max(
                          0,
                          grandTotalYer - payment.payNowAmountYer
                        ).toLocaleString()}{' '}
                        ر.ي
                      </strong>
                    </span>
                  </div>
                )}

                {/* حقلان جميلان للمحافظ الإلكترونية: رقم المحفظة + كود الشراء */}
                {activeProvider.kind === 'wallet' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                        <Phone
                          style={{ color: activeProvider.brandColor }}
                          className="w-3.5 h-3.5"
                        />
                        <span>رقم هاتف المحفظة *</span>
                      </label>
                      <input
                        type="tel"
                        dir="ltr"
                        maxLength={9}
                        value={payment.walletPhone}
                        onChange={(e) =>
                          onPaymentChange({
                            walletPhone: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        placeholder="77XXXXXXX"
                        className={`w-full h-11 px-3.5 rounded-xl border bg-slate-50/70 focus:bg-white outline-none font-mono text-sm font-black text-slate-900 text-right ${
                          modalErrors.walletPhone
                            ? 'border-rose-400'
                            : 'border-slate-200 focus:border-[#0057FF]'
                        }`}
                      />
                      {modalErrors.walletPhone && (
                        <p className="text-[11px] font-bold text-rose-600 mt-1">
                          {modalErrors.walletPhone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5 mb-1.5">
                        <Hash
                          style={{ color: activeProvider.brandColor }}
                          className="w-3.5 h-3.5"
                        />
                        <span>كود الشراء (من تطبيق المحفظة) *</span>
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        maxLength={10}
                        value={payment.walletPurchaseCode}
                        onChange={(e) =>
                          onPaymentChange({
                            walletPurchaseCode: e.target.value.trim(),
                          })
                        }
                        placeholder="مثال: 482910"
                        className={`w-full h-11 px-3.5 rounded-xl border bg-slate-50/70 focus:bg-white outline-none font-mono text-sm font-black text-slate-900 text-right ${
                          modalErrors.walletPurchaseCode
                            ? 'border-rose-400'
                            : 'border-slate-200 focus:border-[#0057FF]'
                        }`}
                      />
                      {modalErrors.walletPurchaseCode && (
                        <p className="text-[11px] font-bold text-rose-600 mt-1">
                          {modalErrors.walletPurchaseCode}
                        </p>
                      )}
                    </div>
                  </div>
                )}

                {/* حقول إيداع بنك الكريمي */}
                {activeProvider.kind === 'bank' && (
                  <div className="space-y-3.5">
                    <div
                      style={{
                        backgroundColor: activeProvider.softBg,
                        borderColor: activeProvider.borderColor,
                      }}
                      className="p-3.5 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <div>
                        <span className="text-[11px] text-slate-600 block">
                          حوّل مبلغ{' '}
                          <strong className="text-slate-900">
                            {amountDueNow.toLocaleString()} ر.ي
                          </strong>{' '}
                          لحساب الكريمي:
                        </span>
                        <span className="text-xs font-black text-slate-900">
                          {activeProvider.accountNo} —{' '}
                          {activeProvider.accountHolder}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard.writeText(
                            activeProvider.accountNo || ''
                          );
                          setCopiedAccount(true);
                          setTimeout(() => setCopiedAccount(false), 1800);
                        }}
                        style={{ backgroundColor: activeProvider.brandColor }}
                        className="h-8 px-3 rounded-lg text-white text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
                      >
                        {copiedAccount ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" />
                        )}
                        <span>{copiedAccount ? 'تم النسخ' : 'نسخ الرقم'}</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          رقم السند / الإشعار البنكي *
                        </label>
                        <input
                          type="text"
                          dir="ltr"
                          value={payment.bankReceiptNumber}
                          onChange={(e) =>
                            onPaymentChange({
                              bankReceiptNumber: e.target.value.trim(),
                            })
                          }
                          placeholder="KR-908412"
                          className={`w-full h-10 px-3 rounded-xl border outline-none font-mono text-sm font-bold text-right ${
                            modalErrors.bankReceiptNumber
                              ? 'border-rose-400'
                              : 'border-slate-200 focus:border-purple-600'
                          }`}
                        />
                        {modalErrors.bankReceiptNumber && (
                          <p className="text-[11px] font-bold text-rose-600 mt-1">
                            {modalErrors.bankReceiptNumber}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          الاسم الرباعي للمودِع *
                        </label>
                        <input
                          type="text"
                          value={payment.bankSenderName}
                          onChange={(e) =>
                            onPaymentChange({ bankSenderName: e.target.value })
                          }
                          placeholder="كما في إشعار التحويل"
                          className={`w-full h-10 px-3 rounded-xl border outline-none text-sm font-bold ${
                            modalErrors.bankSenderName
                              ? 'border-rose-400'
                              : 'border-slate-200 focus:border-purple-600'
                          }`}
                        />
                        {modalErrors.bankSenderName && (
                          <p className="text-[11px] font-bold text-rose-600 mt-1">
                            {modalErrors.bankSenderName}
                          </p>
                        )}
                      </div>
                    </div>

                    {payment.receiptPreviewUrl ? (
                      <div className="flex items-center justify-between p-2.5 rounded-xl border border-slate-200 bg-slate-50">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={payment.receiptPreviewUrl}
                            alt="إشعار التحويل"
                            className="w-11 h-11 rounded-lg object-cover border border-slate-200"
                          />
                          <span className="text-xs font-bold text-slate-800">
                            تم إرفاق صورة السند
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onPaymentChange({ receiptPreviewUrl: null })
                          }
                          className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex items-center justify-center gap-2 h-11 rounded-xl border border-dashed border-slate-300 hover:border-purple-600 bg-slate-50/70 cursor-pointer text-xs font-bold text-slate-600">
                        <ImagePlus className="w-4 h-4 text-purple-600" />
                        <span>إرفاق صورة إشعار التحويل (اختياري)</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleReceiptImage}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                )}

                {activeProvider.kind === 'cod' && (
                  <p className="text-xs font-semibold text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200/70">
                    ستدفع مبلغ{' '}
                    <strong className="text-slate-900">
                      {grandTotalYer.toLocaleString()} ر.ي
                    </strong>{' '}
                    نقداً للمندوب بعد معاينة الطرد والتأكد من سلامة الختم
                    الأمني.
                  </p>
                )}

                {activeProvider.kind === 'credit' && (
                  <div className="p-3.5 rounded-xl bg-blue-50/60 border border-blue-200 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>السقف الائتماني المتاح للورشة: 1,500,000 ر.ي</span>
                    <span className="text-emerald-700">مؤهل للسداد الآجل ✓</span>
                  </div>
                )}
              </div>
            </div>

            {/* تذييل الأزرار */}
            <div className="px-5 sm:px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500">
                <Lock className="w-3.5 h-3.5 text-emerald-600" />
                <span>المبالغ محمية في ضمان المنصة حتى استلام القطع</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="h-11 px-4 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold cursor-pointer"
                >
                  إلغاء
                </button>

                <button
                  type="button"
                  onClick={handleProceedFromForm}
                  style={{ backgroundColor: activeProvider.brandColor }}
                  className="flex-1 sm:flex-initial h-11 px-6 rounded-xl text-white text-xs sm:text-sm font-black inline-flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    تأكيد الدفع ({amountDueNow.toLocaleString()} ر.ي)
                  </span>
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};