'use client';

import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  ImagePlus,
  Layers,
  ShieldCheck,
  Trash2,
  Wallet,
  Wrench,
} from 'lucide-react';
import {
  YEMEN_GOVERNORATES,
  YEMEN_PAYMENT_CHANNELS,
} from '../data/yemenPaymentConfig';
import { BuyerMode, DeliveryFormState, PaymentFormState } from '../types';

interface YemenPaymentStepProps {
  buyerMode: BuyerMode;
  delivery: DeliveryFormState;
  grandTotalYer: number;
  payment: PaymentFormState;
  onChange: (patch: Partial<PaymentFormState>) => void;
  errors: Record<string, string>;
  onPrevStep: () => void;
  onNextStep: () => void;
}

export const YemenPaymentStep = ({
  buyerMode,
  delivery,
  grandTotalYer,
  payment,
  onChange,
  errors,
  onPrevStep,
  onNextStep,
}: YemenPaymentStepProps) => {
  const [copiedAccount, setCopiedAccount] = useState(false);

  const visibleChannels = YEMEN_PAYMENT_CHANNELS.filter((c) =>
    c.id === 'workshop_credit' ? buyerMode === 'b2b' : true
  );

  const activeChannelMeta = visibleChannels.find(
    (c) => c.id === payment.channel
  );

  const govName =
    YEMEN_GOVERNORATES.find((g) => g.id === delivery.governorateId)?.nameAr ??
    '';

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || file.size > 3 * 1024 * 1024) return;
    const reader = new FileReader();
    reader.onload = () => {
      onChange({ receiptImageDataUrl: String(reader.result) });
    };
    reader.readAsDataURL(file);
  };

  const remainingAfterSplit = Math.max(
    0,
    grandTotalYer - Number(payment.payNowAmountYer || 0)
  );

  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-sm space-y-5 animate-in fade-in duration-200"
    >
      {/* شريط تأكيد المرحلة الأولى المنجزة */}
      <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 text-emerald-950 font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
          <span>
            المستلم: <strong>{delivery.recipientName}</strong> ({delivery.primaryPhone}) •{' '}
            {delivery.method === 'store_pickup'
              ? 'استلام مباشر من المتجر'
              : `${govName} - ${delivery.district}`}
          </span>
        </div>
        <button
          type="button"
          onClick={onPrevStep}
          className="inline-flex items-center gap-1 text-[#0057FF] hover:underline font-black cursor-pointer"
        >
          <Edit3 className="w-3.5 h-3.5" />
          <span>تعديل العنوان</span>
        </button>
      </div>

      {/* عنوان المرحلة الثانية */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#0057FF] text-white flex items-center justify-center font-black shadow-md shadow-blue-500/20">
            2
          </span>
          <div>
            <h2 className="text-[17px] sm:text-[19px] font-black text-[#0F172A]">
              المرحلة الثانية: اختيار وسيلة الدفع وإثبات السداد
            </h2>
            <p className="text-[12px] font-bold text-slate-500">
              يتم حجز المبلغ في ضمان المنصة حتى استلام القطع سليمة الختم
            </p>
          </div>
        </div>

        {activeChannelMeta?.supportsSplit && (
          <label className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 cursor-pointer text-[11.5px] font-black text-slate-700 hover:border-[#0057FF]">
            <input
              type="checkbox"
              checked={payment.isSplitPayment}
              onChange={(e) =>
                onChange({
                  isSplitPayment: e.target.checked,
                  payNowAmountYer: e.target.checked
                    ? Math.round(grandTotalYer / 2)
                    : grandTotalYer,
                })
              }
              className="w-4 h-4 rounded text-[#0057FF] cursor-pointer"
            />
            <Layers className="w-3.5 h-3.5 text-[#0057FF]" />
            <span>تجزئة السداد على دفعتين</span>
          </label>
        )}
      </div>

      {/* خيار تجزئة الدفع */}
      {payment.isSplitPayment && activeChannelMeta?.supportsSplit && (
        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
            <span className="font-black text-blue-950">
              المبلغ المراد سداده في الدفعة الأولى (ر.ي):
            </span>
            <span className="font-bold text-blue-800">
              المتبقي لإيصال ثانٍ:{' '}
              <strong>{remainingAfterSplit.toLocaleString()} ر.ي</strong>
            </span>
          </div>
          <input
            type="number"
            min={1000}
            max={grandTotalYer}
            value={payment.payNowAmountYer}
            onChange={(e) =>
              onChange({
                payNowAmountYer: Math.min(
                  grandTotalYer,
                  Math.max(0, Number(e.target.value))
                ),
              })
            }
            className="w-full h-11 px-3.5 rounded-xl border border-blue-300 bg-white font-black text-base text-[#0A1128] outline-none"
          />
        </div>
      )}

      {delivery.method === 'intercity_cargo' && payment.channel === 'cod' && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-2.5 text-[12px] font-bold text-amber-900">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
          <span>
            للشحن بين المحافظات، يُفضل الدفع عبر{' '}
            <strong>جوالي / ون كاش / الكريمي</strong> لتسريع شحن الطرد فوراً.
          </span>
        </div>
      )}

      {/* قائمة وسائل الدفع */}
      <div className="space-y-3">
        {visibleChannels.map((ch) => {
          const isSelected = payment.channel === ch.id;
          const Icon =
            ch.kind === 'wallet'
              ? Wallet
              : ch.kind === 'bank'
              ? Building2
              : ch.kind === 'credit'
              ? Wrench
              : Banknote;

          return (
            <div
              key={ch.id}
              className={`rounded-2xl border-2 transition-all overflow-hidden ${
                isSelected
                  ? 'border-[#0057FF] bg-blue-50/25 shadow-2xs'
                  : 'border-slate-200/90 bg-white hover:border-slate-300'
              }`}
            >
              <button
                type="button"
                onClick={() =>
                  onChange({
                    channel: ch.id,
                    isSplitPayment: ch.supportsSplit
                      ? payment.isSplitPayment
                      : false,
                  })
                }
                className="w-full p-4 flex items-center justify-between gap-3 text-right cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                      isSelected ? 'border-[#0057FF]' : 'border-slate-300'
                    }`}
                  >
                    {isSelected && (
                      <span className="w-2.5 h-2.5 rounded-full bg-[#0057FF]" />
                    )}
                  </span>

                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0 shadow-2xs">
                    <Icon className="w-5 h-5 text-[#0057FF]" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-[14px] font-black text-[#0F172A]">
                        {ch.title}
                      </span>
                      {ch.badge && (
                        <span className="px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-black">
                          {ch.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-[11.5px] font-bold text-slate-500 mt-0.5">
                      {ch.subtitle}
                    </p>
                  </div>
                </div>
              </button>

              {isSelected && ch.kind === 'wallet' && (
                <div className="px-4 pb-4 pt-3 border-t border-slate-200/60 bg-white grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="text-[11.5px] font-extrabold text-slate-700 block mb-1">
                      رقم المحفظة الإلكترونية *
                    </label>
                    <input
                      type="tel"
                      dir="ltr"
                      maxLength={9}
                      value={payment.walletPhone}
                      onChange={(e) =>
                        onChange({
                          walletPhone: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      placeholder="77XXXXXXX"
                      className={`w-full h-11 px-3 rounded-xl border outline-none font-black font-mono text-sm text-right ${
                        errors.walletPhone
                          ? 'border-rose-400'
                          : 'border-slate-200 focus:border-[#0057FF]'
                      }`}
                    />
                    {errors.walletPhone && (
                      <p className="text-[11px] font-bold text-rose-600 mt-1">
                        {errors.walletPhone}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="text-[11.5px] font-extrabold text-slate-700 block mb-1">
                      كود الشراء المُولّد من التطبيق *
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      maxLength={10}
                      value={payment.walletPurchaseCode}
                      onChange={(e) =>
                        onChange({ walletPurchaseCode: e.target.value.trim() })
                      }
                      placeholder="مثال: 482910"
                      className={`w-full h-11 px-3 rounded-xl border outline-none font-black font-mono text-sm text-right ${
                        errors.walletPurchaseCode
                          ? 'border-rose-400'
                          : 'border-slate-200 focus:border-[#0057FF]'
                      }`}
                    />
                    {errors.walletPurchaseCode && (
                      <p className="text-[11px] font-bold text-rose-600 mt-1">
                        {errors.walletPurchaseCode}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {isSelected && ch.kind === 'bank' && (
                <div className="px-4 pb-4 pt-3 border-t border-slate-200/60 bg-white space-y-3.5">
                  <div className="bg-purple-50 border border-purple-200 rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <span className="text-[10.5px] font-bold text-purple-700 block">
                        حوّل مبلغ{' '}
                        {(payment.isSplitPayment
                          ? payment.payNowAmountYer
                          : grandTotalYer
                        ).toLocaleString()}{' '}
                        ر.ي إلى حساب الكريمي:
                      </span>
                      <span className="text-[13px] font-black text-slate-900 block mt-0.5">
                        {ch.bankAccountNumber} — {ch.bankAccountName}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard.writeText(
                          ch.bankAccountNumber || ''
                        );
                        setCopiedAccount(true);
                        setTimeout(() => setCopiedAccount(false), 2000);
                      }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-700 hover:bg-purple-800 text-white text-[11px] font-black cursor-pointer self-start sm:self-auto"
                    >
                      {copiedAccount ? (
                        <Check className="w-3.5 h-3.5" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>{copiedAccount ? 'تم النسخ' : 'نسخ رقم الحساب'}</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="text-[11.5px] font-extrabold text-slate-700 block mb-1">
                        رقم السند / الإشعار البنكي *
                      </label>
                      <input
                        type="text"
                        dir="ltr"
                        value={payment.transferReference}
                        onChange={(e) =>
                          onChange({ transferReference: e.target.value.trim() })
                        }
                        placeholder="KR-908412"
                        className={`w-full h-11 px-3 rounded-xl border outline-none font-black font-mono text-sm text-right ${
                          errors.transferReference
                            ? 'border-rose-400'
                            : 'border-slate-200 focus:border-purple-600'
                        }`}
                      />
                      {errors.transferReference && (
                        <p className="text-[11px] font-bold text-rose-600 mt-1">
                          {errors.transferReference}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="text-[11.5px] font-extrabold text-slate-700 block mb-1">
                        اسم المودِع / صاحب الحساب المحوّل *
                      </label>
                      <input
                        type="text"
                        value={payment.senderName}
                        onChange={(e) =>
                          onChange({ senderName: e.target.value })
                        }
                        placeholder="الاسم الرباعي كما في الإشعار"
                        className={`w-full h-11 px-3 rounded-xl border outline-none font-bold text-sm ${
                          errors.senderName
                            ? 'border-rose-400'
                            : 'border-slate-200 focus:border-purple-600'
                        }`}
                      />
                      {errors.senderName && (
                        <p className="text-[11px] font-bold text-rose-600 mt-1">
                          {errors.senderName}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="text-[11.5px] font-extrabold text-slate-700 block mb-1.5">
                      صورة إشعار التحويل (تُسرّع مطابقة المالية)
                    </label>
                    {payment.receiptImageDataUrl ? (
                      <div className="flex items-center justify-between gap-3 p-2.5 rounded-xl border border-emerald-200 bg-emerald-50/50">
                        <div className="flex items-center gap-3">
                          <img
                            src={payment.receiptImageDataUrl}
                            alt="معاينة الإيصال"
                            className="w-14 h-14 rounded-lg object-cover border border-slate-200"
                          />
                          <div>
                            <p className="text-[12px] font-black text-emerald-800">
                              تم إرفاق صورة السند بنجاح
                            </p>
                            <p className="text-[10.5px] font-bold text-slate-500">
                              سيُحفظ الإيصال مع طلبك مباشرة
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onChange({ receiptImageDataUrl: null })}
                          className="p-2 rounded-lg text-rose-600 hover:bg-rose-50 cursor-pointer"
                          aria-label="إزالة الصورة"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex items-center justify-center gap-2 h-14 rounded-xl border-2 border-dashed border-slate-300 hover:border-purple-500 bg-slate-50 hover:bg-purple-50/30 cursor-pointer text-[12px] font-black text-slate-600 transition-colors">
                        <ImagePlus className="w-5 h-5 text-purple-600" />
                        <span>اضغط لرفع لقطة شاشة لإشعار الكريمي (اختياري)</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>
              )}

              {isSelected && ch.kind === 'credit' && (
                <div className="px-4 pb-4 pt-3 border-t border-slate-200/60 bg-white flex items-center justify-between text-[12px] font-bold text-blue-900">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#0057FF]" />
                    السقف الائتماني المتاح للورشة: 1,500,000 ر.ي
                  </span>
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-700 font-black">
                    معتمد للشراء الآجل
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* أزرار التنقل أسفل المرحلة الثانية */}
      <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onPrevStep}
          className="w-full sm:w-auto h-12 px-5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>السابق: بيانات التوصيل</span>
        </button>

        <button
          type="button"
          onClick={onNextStep}
          className="w-full sm:w-auto h-12 px-7 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer"
        >
          <span>حفظ المتابعة للمراجعة النهائية</span>
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </section>
  );
};