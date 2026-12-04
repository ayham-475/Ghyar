'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, FileText, XCircle } from 'lucide-react';
import { CompletePaymentBundle, YEMEN_PAYMENT_PROVIDERS } from '../types';

interface PaymentReceiptHubProps {
  initialBundle: CompletePaymentBundle;
}

const STATUS_LABELS: Record<string, { label: string; className: string }> = {
  paid: { label: 'مدفوع بالكامل', className: 'bg-emerald-50 text-emerald-700' },
  partially_paid: { label: 'مدفوع جزئياً', className: 'bg-amber-50 text-amber-700' },
  awaiting_verification: { label: 'بانتظار التحقق', className: 'bg-sky-50 text-sky-700' },
  cod_pending: { label: 'الدفع عند الاستلام', className: 'bg-slate-100 text-slate-700' },
  credit_approved: { label: 'آجل معتمد', className: 'bg-blue-50 text-blue-700' },
  pending: { label: 'قيد الانتظار', className: 'bg-slate-100 text-slate-700' },
};

const formatYer = (value: number) =>
  `${Number(value || 0).toLocaleString('ar-YE')} ر.ي`;

function ReceiptStatusIcon({ status }: { status: string }) {
  if (status === 'approved') return <CheckCircle2 className="w-4 h-4 text-emerald-600" aria-hidden />;
  if (status === 'rejected') return <XCircle className="w-4 h-4 text-rose-600" aria-hidden />;
  return <Clock className="w-4 h-4 text-amber-600" aria-hidden />;
}

export function PaymentReceiptHub({ initialBundle }: PaymentReceiptHubProps) {
  const { paymentRequest, receipts } = initialBundle;
  const status = STATUS_LABELS[paymentRequest.status] ?? {
    label: paymentRequest.status,
    className: 'bg-slate-100 text-slate-700',
  };
  const provider = YEMEN_PAYMENT_PROVIDERS.find(
    (p) => p.id === paymentRequest.payment_channel
  );

  return (
    <div dir="rtl" className="max-w-2xl mx-auto flex flex-col gap-4">
      <section className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col gap-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-col gap-1">
            <h1 className="text-lg font-black text-slate-900">
              مطالبة الدفع {paymentRequest.request_number}
            </h1>
            <p className="text-xs text-slate-500">
              الطلب رقم {paymentRequest.order_number}
            </p>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-black ${status.className}`}>
            {status.label}
          </span>
        </div>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-slate-500">الإجمالي</dt>
            <dd className="font-black text-slate-900">{formatYer(paymentRequest.amount_yer)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-slate-500">المدفوع</dt>
            <dd className="font-black text-emerald-700">{formatYer(paymentRequest.paid_amount_yer)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-slate-500">المتبقي</dt>
            <dd className="font-black text-rose-600">{formatYer(paymentRequest.remaining_amount_yer)}</dd>
          </div>
          <div className="flex flex-col gap-1">
            <dt className="text-xs text-slate-500">وسيلة الدفع</dt>
            <dd className="font-black text-slate-900">
              {provider?.shortName ?? paymentRequest.payment_channel}
            </dd>
          </div>
        </dl>
      </section>

      <section className="bg-white rounded-2xl border border-slate-200 p-5 flex flex-col gap-3">
        <h2 className="text-sm font-black text-slate-900 flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#0057FF]" aria-hidden />
          سندات الدفع المرفقة
        </h2>

        {receipts.length === 0 ? (
          <p className="text-xs text-slate-500">لا توجد سندات دفع مسجلة لهذه المطالبة بعد.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {receipts.map((receipt) => (
              <li
                key={receipt.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-100 p-3"
              >
                <div className="flex items-center gap-2">
                  <ReceiptStatusIcon status={receipt.verification_status} />
                  <div className="flex flex-col">
                    <span className="text-xs font-black text-slate-900">
                      {receipt.receipt_number || 'بدون رقم سند'}
                    </span>
                    {receipt.rejection_reason && (
                      <span className="text-xs text-rose-600">{receipt.rejection_reason}</span>
                    )}
                  </div>
                </div>
                <span className="text-xs font-black text-slate-700">
                  {formatYer(receipt.transferred_amount_yer)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <Link
        href="/orders"
        className="self-start px-5 py-2.5 rounded-xl bg-[#0057FF] text-white text-xs font-black"
      >
        العودة إلى طلباتي
      </Link>
    </div>
  );
}
