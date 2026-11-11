'use client';

import React from 'react';
import { Download } from 'lucide-react';
import { PayoutRequest } from '../types';

interface PayoutDetailsPanelProps {
  payout: PayoutRequest;
}

export const PayoutDetailsPanel = ({ payout }: PayoutDetailsPanelProps) => {
  const isCompleted = payout.status === 'مكتمل';
  const isRejected = payout.status === 'مرفوض';

  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs flex flex-col justify-between h-full"
      dir="rtl"
    >
      <div className="space-y-4">
        {/* 1. ترويسة البطاقة */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-6 rounded-full bg-[#10B981]" />
            <h2 className="text-[17px] font-black text-[#0F172A]">
              <span>تفاصيل الحوالة </span>
              <span dir="ltr">{payout.id}</span>
            </h2>
          </div>

          {isCompleted && (
            <span className="px-3 py-1 rounded-lg bg-[#D1FAE5] text-[#059669] text-[11.5px] font-black">
              تم التحويل ✓
            </span>
          )}
          {payout.status === 'قيد المراجعة' && (
            <span className="px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#D97706] text-[11.5px] font-black">
              قيد المراجعة
            </span>
          )}
          {isRejected && (
            <span className="px-3 py-1 rounded-lg bg-[#FEE2E2] text-[#DC2626] text-[11.5px] font-black">
              مرفوض !
            </span>
          )}
        </div>

        {/* 2. صندوق تفصيل المبالغ والرسوم */}
        <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-4 space-y-2.5">
          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold text-slate-600">
              المبلغ المطلوب (<span dir="ltr">requested_amount</span>):
            </span>
            <span className="font-black text-[#0F172A]" dir="ltr">
              {payout.requestedAmountYer.toLocaleString()} YER
            </span>
          </div>

          <div className="flex items-center justify-between text-[12px]">
            <span className="font-bold text-slate-600">
              رسوم التحويل البنكي (<span dir="ltr">transfer_fee</span>):
            </span>
            <span className="font-black text-[#DC2626]" dir="ltr">
              - {payout.transferFeeYer.toLocaleString()} YER
            </span>
          </div>

          <div className="border-t border-slate-200/80 pt-2.5 flex items-center justify-between">
            <span className="text-[12.5px] font-black text-[#0F172A]">
              الصافي المحول (<span dir="ltr">net_transferred</span>)
            </span>
            <span className="text-[16px] font-black text-[#059669]" dir="ltr">
              {payout.netTransferredYer.toLocaleString()} YER
            </span>
          </div>
        </div>

        {/* 3. بيانات الحساب المستفيد */}
        <div className="bg-white border border-slate-200/80 rounded-xl p-4 space-y-2">
          <h3 className="text-[12px] font-black text-[#0057FF] mb-2">
            بيانات الحساب المستفيد (<span dir="ltr">account_details</span>)
          </h3>

          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-bold text-slate-500">طريقة السحب:</span>
            <span className="font-black text-[#0F172A]">
              {payout.fullMethodName}
            </span>
          </div>

          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-bold text-slate-500">رقم الحساب والمستفيد:</span>
            <span className="font-black text-[#0F172A]">
              <span dir="ltr">{payout.accountNumber}</span> - {payout.beneficiaryName}
            </span>
          </div>

          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-bold text-slate-500">
              تاريخ الطلب (<span dir="ltr">created_at</span>):
            </span>
            <span className="font-black text-[#0F172A]" dir="ltr">
              {payout.createdAt}
            </span>
          </div>

          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-bold text-slate-500">
              تاريخ التنفيذ (<span dir="ltr">processed_at</span>):
            </span>
            <span
              className={`font-black ${
                isCompleted ? 'text-[#059669]' : 'text-amber-600'
              }`}
              dir="ltr"
            >
              {payout.processedAt || 'قيد المعالجة'}
            </span>
          </div>
        </div>

        {/* 4. إشعار الحوالة المرفق (transfer_receipt_url) */}
        <div>
          <h4 className="text-[12px] font-black text-[#0F172A] mb-2 text-left" dir="ltr">
            إشعار الحوالة المرفق (transfer_receipt_url)
          </h4>

          <div className="border-2 border-dashed border-blue-200 bg-[#F8FAFC] rounded-2xl p-4 flex items-center justify-center">
            <div className="w-full max-w-[290px] bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden text-center">
              <div className="bg-[#1E3A8A] text-white py-2 px-3 text-[11.5px] font-black">
                إشعار تحويل مالي - {payout.methodName}
              </div>
              <div className="p-3.5 space-y-1.5 text-[11px]">
                <p className="font-bold text-slate-600">
                  رقم الحوالة المرجعي:{' '}
                  <span className="font-black text-[#0F172A]" dir="ltr">
                    {payout.receiptRef || 'قيد الإصدار'}
                  </span>
                </p>
                <p className="font-bold text-slate-600">
                  المبلغ المحول:{' '}
                  <span className="font-black text-[#059669]" dir="ltr">
                    {payout.netTransferredYer.toLocaleString()} YER
                  </span>
                </p>
                <p className="font-bold text-slate-600">
                  المستفيد:{' '}
                  <span className="font-black text-[#0F172A]">
                    {payout.beneficiaryStoreName || 'مركز العريفي لقطع الغيار'}
                  </span>
                </p>

                <button
                  type="button"
                  className="pt-1 text-[10.5px] font-black text-[#0057FF] hover:underline cursor-pointer block mx-auto"
                >
                  انقر لتكبير صورة الإشعار الأصلي
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 5. ملاحظات الإدارة المالية */}
        <div className="bg-[#EFF6FF] border border-blue-200/80 rounded-xl p-3 text-right">
          <p className="text-[11px] font-black text-[#1E40AF] mb-1">
            ملاحظات الإدارة المالية (<span dir="ltr">admin_notes</span>):
          </p>
          <p className="text-[11px] font-bold text-slate-700">
            &quot;{payout.adminNotes}&quot;
          </p>
        </div>
      </div>

      {/* 6. زر تحميل صورة الإشعار */}
      <button
        type="button"
        onClick={() => alert(`جاري تحميل إشعار الحوالة ${payout.id} بصيغة PDF...`)}
        className="mt-4 w-full py-3 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors shadow-sm shadow-blue-500/20 flex items-center justify-center gap-2 cursor-pointer"
      >
        <Download className="w-4 h-4" />
        <span>تحميل صورة إشعار الحوالة (PDF/PNG)</span>
      </button>
    </div>
  );
};