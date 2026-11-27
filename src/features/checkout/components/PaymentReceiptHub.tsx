'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  ImagePlus,
  KeyRound,
  Loader2,
  PlusCircle,
  ShieldCheck,
  Store,
  XCircle,
} from 'lucide-react';
import { useToast } from '../../../Hooks/UseContext/useToast';
import { PaymentCheckoutService } from '../services/paymentCheckout.service';
import {
  CompletePaymentBundle,
  PaymentRequestStatus,
  YemenPaymentChannel,
} from '../types';

const REQ_STATUS_META: Record<
  PaymentRequestStatus,
  { label: string; classes: string }
> = {
  paid: {
    label: 'مسدّد بالكامل (محجوز بالضمان)',
    classes: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/40',
  },
  partially_paid: {
    label: 'مسدّد جزئياً — بانتظار استكمال المتبقي',
    classes: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
  },
  awaiting_verification: {
    label: 'بانتظار مراجعة السند البنكي',
    classes: 'bg-purple-500/20 text-purple-200 border-purple-400/40',
  },
  cod_pending: {
    label: 'معتمد — الدفع نقداً عند الاستلام',
    classes: 'bg-blue-500/20 text-blue-200 border-blue-400/40',
  },
  credit_approved: {
    label: 'معتمد على الحساب الآجل للورشة',
    classes: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  },
  pending: {
    label: 'بانتظار السداد',
    classes: 'bg-slate-500/20 text-slate-200 border-slate-400/40',
  },
  expired: {
    label: 'منتهي الصلاحية',
    classes: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
  },
};

export const PaymentReceiptHub = ({
  initialBundle,
}: {
  initialBundle: CompletePaymentBundle;
}) => {
  const { toast } = useToast();
  const [bundle, setBundle] = useState<CompletePaymentBundle>(initialBundle);
  const [showAddReceipt, setShowAddReceipt] = useState(
    initialBundle.paymentRequest.remaining_amount_yer > 0 &&
      initialBundle.paymentRequest.status === 'partially_paid'
  );
  const [isSending, setIsSending] = useState(false);

  const [newChannel, setNewChannel] = useState<YemenPaymentChannel>('jawali');
  const [newAmount, setNewAmount] = useState<number>(
    initialBundle.paymentRequest.remaining_amount_yer ||
      initialBundle.paymentRequest.amount_yer
  );
  const [newPhone, setNewPhone] = useState(initialBundle.order.primary_phone);
  const [newRef, setNewRef] = useState('');
  const [newSender, setNewSender] = useState(initialBundle.order.recipient_name);
  const [newImg, setNewImg] = useState<string | null>(null);

  const { order, subOrders, paymentRequest, receipts } = bundle;
  const statusMeta = REQ_STATUS_META[paymentRequest.status];
  const progressPct = Math.min(
    100,
    Math.round(
      (Number(paymentRequest.paid_amount_yer || 0) /
        Math.max(1, Number(paymentRequest.amount_yer))) *
        100
    )
  );

  const hasRejectedReceipt = receipts.some(
    (r) => r.verification_status === 'rejected'
  );
  const canAddMoreReceipts =
    paymentRequest.remaining_amount_yer > 0 &&
    paymentRequest.status !== 'cod_pending' &&
    paymentRequest.status !== 'credit_approved';

  const handleUploadNewImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setNewImg(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmitReceipt = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRef.trim() || newAmount <= 0) {
      toast.error('يرجى إدخال رقم السند والمبلغ الصحيح');
      return;
    }

    setIsSending(true);
    try {
      const { receipt, updatedRequest } =
        await PaymentCheckoutService.submitAdditionalReceipt({
          paymentRequest,
          channel: newChannel,
          amountYer: newAmount,
          payerPhone: newPhone,
          receiptNumber: newRef.trim(),
          senderName: newSender.trim(),
          receiptImageUrl: newImg,
        });

      setBundle((prev) => ({
        ...prev,
        paymentRequest: updatedRequest,
        receipts: [receipt, ...prev.receipts],
      }));
      setNewRef('');
      setNewImg(null);
      setNewAmount(updatedRequest.remaining_amount_yer);
      setShowAddReceipt(false);
      toast.success('تم تسجيل إيصال الدفع وتحديث حالة المطالبة بنجاح');
    } catch {
      toast.error('تعذر حفظ الإيصال');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div dir="rtl" className="max-w-4xl mx-auto space-y-6">
      {/* بطاقة حالة الطلب وطلب الدفع */}
      <section className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-l from-[#0A1128] via-[#0D1B3E] to-[#051C2C] text-white p-6 sm:p-7 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-black">
                  مركز متابعة السداد والطلب الموحد
                </h1>
                <p className="text-xs font-bold text-slate-300 mt-0.5">
                  فاتورة رقم {order.order_number} • مطالبة دفع{' '}
                  {paymentRequest.request_number}
                </p>
              </div>
            </div>

            <span
              className={`px-3 py-1.5 rounded-xl border text-xs font-black ${statusMeta.classes}`}
            >
              {statusMeta.label}
            </span>
          </div>

          {/* شريط التقدم المالي لطلب الدفع */}
          {paymentRequest.status !== 'cod_pending' &&
            paymentRequest.status !== 'credit_approved' && (
              <div className="bg-white/10 rounded-2xl p-4 space-y-2 border border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-black">
                  <span>
                    المدفوع والمعتمد:{' '}
                    <strong className="text-emerald-300">
                      {Number(paymentRequest.paid_amount_yer).toLocaleString()}{' '}
                      ر.ي
                    </strong>
                  </span>
                  <span>
                    المتبقي:{' '}
                    <strong className="text-[#FDE047]">
                      {Number(
                        paymentRequest.remaining_amount_yer
                      ).toLocaleString()}{' '}
                      ر.ي
                    </strong>
                  </span>
                  <span>
                    الإجمالي:{' '}
                    {Number(paymentRequest.amount_yer).toLocaleString()} ر.ي
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-white/15 overflow-hidden">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full bg-gradient-to-l from-emerald-400 to-[#FDE047] rounded-full transition-all duration-300"
                  />
                </div>
              </div>
            )}
        </div>

        <div className="p-6 space-y-6">
          {/* كود الاستلام السري PIN */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <KeyRound className="w-5 h-5" />
              </div>
              <div>
                <p className="text-[13px] font-black text-slate-900">
                  رمز تأكيد الاستلام (PIN)
                </p>
                <p className="text-[11px] font-bold text-slate-600">
                  سلّمه للمندوب أو المتجر فقط بعد فحص القطعة والتأكد من سلامة
                  الختم الأمني
                </p>
              </div>
            </div>
            <span
              dir="ltr"
              className="text-2xl font-black font-mono tracking-widest text-amber-900 bg-white px-4 py-1.5 rounded-xl border border-amber-200"
            >
              {order.pickup_verification_code}
            </span>
          </div>

          {/* قسم إيصالات الدفع المسجلة (payment_receipts) + زر إضافة/تصحيح سند */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-black text-slate-900 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4 text-[#0057FF]" />
                <span>إيصالات وسندات الدفع المرتبطة ({receipts.length})</span>
              </h2>

              {canAddMoreReceipts && (
                <button
                  type="button"
                  onClick={() => setShowAddReceipt((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white text-xs font-black cursor-pointer transition-colors"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>
                    {hasRejectedReceipt
                      ? 'رفع إيصال بديل مصحّح'
                      : 'إضافة دفعة / إيصال للمتبقي'}
                  </span>
                </button>
              )}
            </div>

            {receipts.length === 0 ? (
              <p className="text-xs font-bold text-slate-500 bg-slate-50 rounded-xl p-3.5 border border-slate-100">
                لا توجد سندات إلكترونية مطلوبة حالياً (طريقة الدفع المختارة:{' '}
                {order.payment_method}).
              </p>
            ) : (
              <div className="space-y-2.5">
                {receipts.map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3">
                      {rec.receipt_image_url && (
                        <img
                          src={rec.receipt_image_url}
                          alt="سند"
                          className="w-12 h-12 rounded-xl object-cover border border-slate-200"
                        />
                      )}
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            dir="ltr"
                            className="font-mono font-black text-xs text-slate-900 bg-white px-2 py-0.5 rounded border border-slate-200"
                          >
                            {rec.receipt_number}
                          </span>
                          <span className="text-xs font-extrabold text-slate-600">
                            {rec.payment_channel}
                          </span>
                        </div>
                        <p className="text-[11px] font-bold text-slate-500 mt-1">
                          المبلغ:{' '}
                          <strong className="text-slate-900">
                            {Number(rec.transferred_amount_yer).toLocaleString()}{' '}
                            ر.ي
                          </strong>{' '}
                          • الهاتف: {rec.payer_phone}
                        </p>
                        {rec.verification_status === 'rejected' &&
                          rec.rejection_reason && (
                            <p className="text-[11px] font-black text-rose-600 mt-1 flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5" />
                              سبب الرفض: {rec.rejection_reason}
                            </p>
                          )}
                      </div>
                    </div>

                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black ${
                        rec.verification_status === 'approved'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : rec.verification_status === 'rejected'
                          ? 'bg-rose-50 text-rose-700 border border-rose-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {rec.verification_status === 'approved' ? (
                        <CheckCircle2 className="w-3.5 h-3.5" />
                      ) : rec.verification_status === 'rejected' ? (
                        <XCircle className="w-3.5 h-3.5" />
                      ) : (
                        <Clock className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {rec.verification_status === 'approved'
                          ? 'معتمد ومطابق'
                          : rec.verification_status === 'rejected'
                          ? 'مرفوض'
                          : 'قيد مراجعة المالية'}
                      </span>
                    </span>
                  </div>
                ))}
              </div>
            )}

            {/* نموذج إضافة إيصال إضافي أو بديل */}
            {showAddReceipt && canAddMoreReceipts && (
              <form
                onSubmit={handleSubmitReceipt}
                className="rounded-2xl border-2 border-blue-200 bg-blue-50/40 p-4 space-y-3.5"
              >
                <p className="text-xs font-black text-[#0A1128]">
                  تسجيل إيصال دفع جديد لنفس المطالبة ({paymentRequest.request_number})
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <select
                    value={newChannel}
                    onChange={(e) =>
                      setNewChannel(e.target.value as YemenPaymentChannel)
                    }
                    className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-black"
                  >
                    <option value="jawali">محفظة جوالي</option>
                    <option value="onecash">محفظة ون كاش</option>
                    <option value="floosak">محفظة فلوسك</option>
                    <option value="kuraimi_deposit">إيداع بنك الكريمي</option>
                  </select>

                  <input
                    type="number"
                    min={500}
                    max={paymentRequest.remaining_amount_yer}
                    value={newAmount}
                    onChange={(e) => setNewAmount(Number(e.target.value))}
                    placeholder="المبلغ بالريال اليمني"
                    className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-black"
                  />

                  <input
                    type="text"
                    dir="ltr"
                    value={newRef}
                    onChange={(e) => setNewRef(e.target.value)}
                    placeholder="كود الشراء أو رقم السند *"
                    className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-mono font-black text-right"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="tel"
                    dir="ltr"
                    value={newPhone}
                    onChange={(e) =>
                      setNewPhone(e.target.value.replace(/\D/g, ''))
                    }
                    placeholder="رقم الهاتف"
                    className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-mono font-black text-right"
                  />
                  <input
                    type="text"
                    value={newSender}
                    onChange={(e) => setNewSender(e.target.value)}
                    placeholder="اسم المودِع"
                    className="h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs font-bold"
                  />
                </div>

                {newChannel === 'kuraimi_deposit' && (
                  <label className="flex items-center justify-center gap-2 h-11 rounded-xl border border-dashed border-purple-400 bg-white cursor-pointer text-xs font-black text-purple-700">
                    <ImagePlus className="w-4 h-4" />
                    <span>
                      {newImg
                        ? 'تم إرفاق صورة السند ✓'
                        : 'إرفاق صورة إشعار التحويل'}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleUploadNewImage}
                      className="hidden"
                    />
                  </label>
                )}

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddReceipt(false)}
                    className="px-4 h-10 rounded-xl bg-white border border-slate-200 text-xs font-black text-slate-600 cursor-pointer"
                  >
                    إلغاء
                  </button>
                  <button
                    type="submit"
                    disabled={isSending}
                    className="px-5 h-10 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white text-xs font-black inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSending && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    <span>تأكيد وإرسال الإيصال</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* الطلبات الفرعية للتجار والأختام الأمنية */}
          <div className="space-y-3">
            <h2 className="text-sm font-black text-slate-900">
              الطلبات الفرعية الموجّهة للتجار ({subOrders.length} متاجر):
            </h2>
            {subOrders.map((sub) => (
              <div
                key={sub.id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 space-y-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200/70">
                  <div className="flex items-center gap-2">
                    <Store className="w-4 h-4 text-[#0057FF]" />
                    <span className="text-xs font-black text-slate-900">
                      {sub.store_name}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-blue-100 text-[#0057FF] text-[10.5px] font-black">
                      {sub.shipping_provider}
                    </span>
                  </div>
                  <span
                    dir="ltr"
                    className="text-[11px] font-mono font-black bg-white px-2.5 py-1 rounded-lg border border-slate-200"
                  >
                    {sub.tracking_number}
                  </span>
                </div>

                {sub.items.map((it) => (
                  <div
                    key={it.id}
                    className="flex flex-wrap items-center justify-between gap-2 text-xs bg-white p-2.5 rounded-xl border border-slate-100"
                  >
                    <div>
                      <p className="font-black text-slate-900">
                        {it.part_name} × {it.quantity}
                      </p>
                      <div className="flex items-center gap-2 mt-0.5">
                        <span
                          dir="ltr"
                          className="text-[10.5px] font-mono text-slate-500 font-bold"
                        >
                          Seal: {it.security_seal_code}
                        </span>
                        {it.is_fitment_verified && (
                          <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            <ShieldCheck className="w-3 h-3" /> توافق موثّق
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="font-black text-slate-900">
                      {(it.unit_price_yer * it.quantity).toLocaleString()} ر.ي
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Link
              href={`/payments/${paymentRequest.id}`}
              className="flex-1 h-12 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-black text-xs sm:text-sm flex items-center justify-center"
            >
              رابط مطالبة الدفع للمتابعة لاحقاً
            </Link>
            <Link
              href="/orders"
              className="flex-1 h-12 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white font-black text-xs sm:text-sm flex items-center justify-center"
            >
              الانتقال إلى طلباتي
            </Link>
            <Link
              href="/"
              className="h-12 px-5 rounded-xl bg-[#0A1128] text-white font-black text-xs sm:text-sm flex items-center justify-center gap-1.5"
            >
              <ArrowRight className="w-4 h-4" />
              <span>الرئيسية</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};