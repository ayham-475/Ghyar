'use client';

import React from 'react';
import { Printer, ArrowLeft } from 'lucide-react';
import { LedgerEntryItem } from '../types';

interface AccountingVoucherPanelProps {
  entry: LedgerEntryItem;
  onOpenReceiptModal: (entry: LedgerEntryItem) => void;
}

export const AccountingVoucherPanel = ({
  entry,
  onOpenReceiptModal,
}: AccountingVoucherPanelProps) => {
  const { accountingBreakdown, receiptInfo } = entry;
  const isIncoming = entry.direction === 'in';

  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col justify-between h-full"
      dir="rtl"
    >
      <div>
        {/* 1. الهيدر الكحلي الداكن للسند */}
        <div className="bg-[#071739] text-white p-4 flex items-center justify-between">
          <div className="text-right">
            <h2 className="text-[15px] font-black text-white">
              <span>سند قيد معاملة </span>
              <span dir="ltr">{entry.id}</span>
            </h2>
            <p className="text-[11px] font-extrabold text-sky-400 mt-0.5" dir="ltr">
              Order {accountingBreakdown.orderNumber} • Wallet{' '}
              {accountingBreakdown.walletId}
            </p>
          </div>

          <span
            dir="ltr"
            className={`px-3 py-1.5 rounded-lg text-[11.5px] font-black border ${
              isIncoming
                ? 'bg-[#064E3B] text-[#34D399] border-emerald-500/40'
                : 'bg-red-950 text-red-300 border-red-500/40'
            }`}
          >
            {isIncoming ? 'Credit + وارد' : 'Debit - صادر'}
          </span>
        </div>

        <div className="p-4 space-y-3.5">
          {/* 2. التفصيل المحاسبي للطلب */}
          <div className="bg-[#F8FAFC] border border-slate-200/80 rounded-xl p-3.5 space-y-2">
            <h3 className="text-[12.5px] font-black text-[#0F172A] border-b border-slate-200/70 pb-2">
              التفصيل المحاسبي للطلب (<span dir="ltr">{accountingBreakdown.orderNumber}</span>)
            </h3>

            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-bold text-slate-600">
                إجمالي الفاتورة (<span dir="ltr">total_amount_yer</span>):
              </span>
              <span className="font-black text-[#0F172A]" dir="ltr">
                {accountingBreakdown.totalInvoiceYer.toLocaleString()} YER
              </span>
            </div>

            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-bold text-slate-600">
                رسوم التوصيل (<span dir="ltr">delivery_fee_yer</span>):
              </span>
              <span className="font-black text-[#059669]" dir="ltr">
                {accountingBreakdown.deliveryFeeYer.toFixed(2)} YER
              </span>
            </div>

            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-bold text-slate-600">
                عمولة المنصة {accountingBreakdown.commissionRate}% (
                <span dir="ltr">commission</span>):
              </span>
              <span className="font-black text-[#DC2626]" dir="ltr">
                - {accountingBreakdown.commissionYer.toLocaleString()} YER
              </span>
            </div>

            <div className="border-t border-slate-200/80 pt-2 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-black text-[#059669]">
                  الصافي المقيد (<span dir="ltr">amount_yer</span>):
                </span>
                <span
                  className={`text-[14.5px] font-black ${
                    accountingBreakdown.netCreditedYer >= 0
                      ? 'text-[#059669]'
                      : 'text-[#DC2626]'
                  }`}
                  dir="ltr"
                >
                  {accountingBreakdown.netCreditedYer >= 0 ? '+ ' : '- '}
                  {Math.abs(accountingBreakdown.netCreditedYer).toLocaleString()} YER
                </span>
              </div>

              <div className="flex items-center justify-between text-[11.5px]">
                <span className="font-bold text-slate-600">
                  الرصيد بعد الحركة (<span dir="ltr">balance_after</span>):
                </span>
                <span className="font-black text-[#0057FF]" dir="ltr">
                  {accountingBreakdown.balanceAfterYer.toLocaleString()} YER
                </span>
              </div>
            </div>
          </div>

          {/* 3. بيانات إيصال الدفع (payment_receipts) */}
          <div className="bg-white border border-slate-200/80 rounded-xl p-3.5 space-y-2">
            <h3 className="text-[12px] font-black text-[#0057FF] mb-1">
              بيانات إيصال الدفع (<span dir="ltr">payment_receipts</span>)
            </h3>

            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-bold text-slate-500">
                بوابة الدفع (<span dir="ltr">payment_gateway</span>):
              </span>
              <span className="font-black text-[#0F172A]">
                {receiptInfo.gatewayName}
              </span>
            </div>

            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-bold text-slate-500">
                مرجع البوابة (<span dir="ltr">reference_number</span>):
              </span>
              <span className="font-black text-[#0F172A]" dir="ltr">
                {receiptInfo.referenceNumber}
              </span>
            </div>

            <div className="flex items-center justify-between text-[11.5px]">
              <span className="font-bold text-slate-500">
                آلية التحقق (<span dir="ltr">verification_method</span>):
              </span>
              <span className="px-2.5 py-0.5 rounded-md bg-[#D1FAE5] text-[#059669] text-[10.5px] font-black">
                {receiptInfo.verificationMethod === 'auto_sms'
                  ? '✓ آلي (auto_sms)'
                  : '✓ تدقيق مالي معتمد'}
              </span>
            </div>

            <p className="text-[11px] font-bold text-slate-600 pt-1 border-t border-slate-100">
              البيان: {receiptInfo.statementText}
            </p>
          </div>

          {/* 4. صندوق معاينة صورة إشعار سداد العميل */}
          <div className="border-2 border-dashed border-blue-200 bg-[#F8FAFC] rounded-xl p-3 flex items-center justify-between gap-3">
            {/* أيقونة الإيصال الموثق */}
            <div className="w-14 h-14 rounded-xl bg-white border border-blue-200 flex flex-col items-center justify-center shrink-0 shadow-2xs">
              <span className="text-[9px] font-black text-[#0057FF]">RECEIPT</span>
              <span className="text-[9px] font-extrabold text-slate-500 mt-0.5" dir="ltr">
                {receiptInfo.receiptId}
              </span>
            </div>

            <div className="flex-1 text-center">
              <p className="text-[12px] font-black text-[#0F172A]">
                صورة إشعار سداد العميل
              </p>
              <p className="text-[10px] font-bold text-slate-400" dir="ltr">
                receipt_image_url • Verified
              </p>
              <button
                type="button"
                onClick={() => onOpenReceiptModal(entry)}
                className="mt-1 inline-flex items-center gap-1 text-[11px] font-black text-[#0057FF] hover:underline cursor-pointer"
              >
                <span>معاينة وتكبير الإشعار المرفق</span>
                <ArrowLeft className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 5. زر طباعة سند القيد المحاسبي (PDF) */}
      <div className="p-4 pt-0">
        <button
          type="button"
          onClick={() => onOpenReceiptModal(entry)}
          className="w-full py-3 bg-[#071739] hover:bg-[#0c2354] text-white rounded-xl text-[13px] font-black transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
        >
          <Printer className="w-4 h-4 text-sky-400" />
          <span>طباعة سند القيد المحاسبي (PDF)</span>
        </button>
      </div>
    </div>
  );
};