'use client';

import React from 'react';
import { X, Printer, CheckCircle2, ShieldCheck, Download } from 'lucide-react';
import { LedgerEntryItem } from '../types';

interface ReceiptPreviewModalProps {
  entry: LedgerEntryItem | null;
  onClose: () => void;
}

export const ReceiptPreviewModal = ({
  entry,
  onClose,
}: ReceiptPreviewModalProps) => {
  if (!entry) return null;

  const { accountingBreakdown, receiptInfo } = entry;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* خلفية معتمة جزئياً */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#071739]/70 backdrop-blur-[2px] animate-in fade-in duration-200"
      />

      {/* نافذة الإشعار والسند المحاسبي */}
      <div
        dir="rtl"
        className="relative z-10 w-full max-w-[540px] bg-white rounded-[24px] shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-200"
      >
        {/* الهيدر الداكن */}
        <div className="bg-[#071739] text-white p-5 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#34D399]" />
              <h3 className="text-[16px] font-black">
                معاينة إشعار السداد وسند القيد الموثق
              </h3>
            </div>
            <p className="text-[11.5px] font-bold text-sky-300 mt-1" dir="ltr">
              {entry.id} • Receipt {receiptInfo.receiptId} • Verified
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[80vh] overflow-y-auto no-scrollbar">
          {/* بطاقة محاكاة الإيصال الرقمي المرفق */}
          <div className="bg-[#F8FAFC] border-2 border-dashed border-blue-300 rounded-2xl p-5 text-center space-y-3 relative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D1FAE5] text-[#059669] text-[11px] font-black">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>تم التحقق الآلي عبر رسالة البوابة (auto_sms)</span>
            </div>

            <h4 className="text-[15px] font-black text-[#0F172A]">
              إشعار عملية سداد إلكتروني - {receiptInfo.gatewayName}
            </h4>

            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-2.5 text-[12px] text-right shadow-2xs">
              <div className="flex justify-between">
                <span className="font-bold text-slate-500">رقم المرجع (Reference):</span>
                <span className="font-black text-[#0057FF]" dir="ltr">
                  {receiptInfo.referenceNumber}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-500">اسم المودع / العميل:</span>
                <span className="font-black text-[#0F172A]">
                  {receiptInfo.customerName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-500">رقم الهاتف / الحساب:</span>
                <span className="font-black text-[#0F172A]" dir="ltr">
                  {receiptInfo.customerPhone}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="font-bold text-slate-500">تاريخ ووقت السداد:</span>
                <span className="font-black text-[#0F172A]" dir="ltr">
                  {receiptInfo.paidAt}
                </span>
              </div>
              <div className="border-t border-slate-100 pt-2 flex justify-between items-center">
                <span className="font-black text-[#0F172A]">المبلغ الإجمالي المسدد:</span>
                <span className="text-[16px] font-black text-[#059669]" dir="ltr">
                  {accountingBreakdown.totalInvoiceYer.toLocaleString()} YER
                </span>
              </div>
            </div>

            <p className="text-[11px] font-bold text-slate-500">
              {receiptInfo.statementText}
            </p>
          </div>

          {/* ملخص القيد المحاسبي */}
          <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-[12px]">
            <div className="flex justify-between">
              <span className="font-bold text-slate-500">عمولة المنصة المقتطعة (5%):</span>
              <span className="font-black text-[#DC2626]" dir="ltr">
                - {accountingBreakdown.commissionYer.toLocaleString()} YER
              </span>
            </div>
            <div className="flex justify-between">
              <span className="font-black text-[#0F172A]">صافي المبلغ المقيد للمتجر:</span>
              <span className="font-black text-[#059669]" dir="ltr">
                {accountingBreakdown.netCreditedYer.toLocaleString()} YER
              </span>
            </div>
          </div>

          {/* أزرار الطباعة والتحميل */}
          <div className="flex items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => window.print()}
              className="flex-1 py-3 bg-[#071739] hover:bg-[#0c2354] text-white rounded-xl text-[13px] font-black flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4 text-sky-400" />
              <span>طباعة السند والإشعار (PDF)</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[13px] font-black transition-colors cursor-pointer"
            >
              إغلاق
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};