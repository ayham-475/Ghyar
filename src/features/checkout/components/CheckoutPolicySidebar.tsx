'use client';

import React from 'react';
import {
  Lock,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Store,
} from 'lucide-react';
import { BuyerMode } from '../types';

interface StorePreviewRow {
  storeId: string;
  itemsCount: number;
  subTotal: number;
}

interface CheckoutPolicySidebarProps {
  buyerMode: BuyerMode;
  totalUnits: number;
  verifiedPartsCount: number;
  storeGroups: StorePreviewRow[];
  subTotalYer: number;
  b2bSavingsYer: number;
  shippingTotalYer: number;
  vatAmountYer: number;
  grandTotalYer: number;
  payNowAmountYer: number;
  isSplitPayment: boolean;
}

export const CheckoutPolicySidebar = ({
  buyerMode,
  totalUnits,
  verifiedPartsCount,
  storeGroups,
  subTotalYer,
  b2bSavingsYer,
  shippingTotalYer,
  vatAmountYer,
  grandTotalYer,
  payNowAmountYer,
  isSplitPayment,
}: CheckoutPolicySidebarProps) => {
  return (
    <aside
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-200/90 shadow-lg overflow-hidden sticky top-24"
    >
      <div className="bg-[#0A1128] text-white px-5 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-[15.5px] font-black">ملخص الفاتورة الموحدة</h2>
          <p className="text-[11px] font-bold text-slate-300 mt-0.5">
            تُجزّأ آلياً إلى {storeGroups.length} طلبات فرعية للتجار
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-xl bg-white/10 text-[#FDE047] text-[11px] font-black">
          {totalUnits} قطع
        </span>
      </div>

      <div className="p-5 space-y-4">
        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200/80 space-y-2 text-[11.5px] font-bold">
          <div className="flex items-start gap-2 text-emerald-800">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
            <span>
              <strong>ضمان التوافق:</strong> {verifiedPartsCount} من{' '}
              {totalUnits} قطع مربوطة بالمركبة/VIN (إرجاع مجاني على المنصة عند
              خطأ التوافق).
            </span>
          </div>
          {verifiedPartsCount < totalUnits && (
            <div className="flex items-start gap-2 text-amber-800">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                القطع المختارة مباشرة دون ربط مركبة تخضع لتحمّل المشتري الشحن
                العكسي عند عدم التطابق.
              </span>
            </div>
          )}
        </div>

        <div className="space-y-1.5 text-[12px]">
          <p className="font-black text-slate-600">توزيع الشحنات الفرعية:</p>
          {storeGroups.map((sg) => (
            <div
              key={sg.storeId}
              className="flex items-center justify-between font-bold text-slate-700 bg-slate-50 px-3 py-2 rounded-xl"
            >
              <span className="inline-flex items-center gap-1.5">
                <Store className="w-3.5 h-3.5 text-[#0057FF]" />
                متجر #{sg.storeId} ({sg.itemsCount} قطع)
              </span>
              <span className="font-black text-slate-900">
                {sg.subTotal.toLocaleString()} ر.ي
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-2 pt-2 border-t border-slate-100 text-[13px]">
          <div className="flex justify-between">
            <span className="font-bold text-slate-500">المجموع الفرعي</span>
            <span className="font-black text-slate-800">
              {subTotalYer.toLocaleString()} ر.ي
            </span>
          </div>

          {buyerMode === 'b2b' && b2bSavingsYer > 0 && (
            <div className="flex justify-between text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
              <span className="font-extrabold text-[12px] flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> توفير أسعار الورش
              </span>
              <span className="font-black">
                -{b2bSavingsYer.toLocaleString()} ر.ي
              </span>
            </div>
          )}

          <div className="flex justify-between">
            <span className="font-bold text-slate-500">رسوم التوصيل</span>
            <span className="font-black text-slate-800">
              {shippingTotalYer === 0
                ? 'مجاني'
                : `${shippingTotalYer.toLocaleString()} ر.ي`}
            </span>
          </div>

          <div className="flex justify-between">
            <span className="font-bold text-slate-500">
              ضريبة القيمة المضافة (5%)
            </span>
            <span className="font-black text-slate-800">
              {vatAmountYer.toLocaleString()} ر.ي
            </span>
          </div>
        </div>

        <div className="bg-gradient-to-l from-orange-50 to-amber-50 border border-orange-200 rounded-2xl p-4 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="font-black text-slate-800 text-[14px]">
              إجمالي الفاتورة
            </span>
            <span className="text-[21px] font-black text-[#0F172A]">
              {grandTotalYer.toLocaleString()}{' '}
              <span className="text-xs font-bold text-slate-600">ر.ي</span>
            </span>
          </div>
          {isSplitPayment && payNowAmountYer < grandTotalYer && (
            <div className="flex items-center justify-between text-[12px] font-black text-[#0057FF] pt-1 border-t border-orange-200/70">
              <span>المستحق في الدفعة الأولى:</span>
              <span>{payNowAmountYer.toLocaleString()} ر.ي</span>
            </div>
          )}
        </div>

        <p className="text-[11px] font-bold text-slate-500 flex items-center justify-center gap-1.5 pt-1">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          <span>كل قطعة مزوّدة بختم أمني لمنع التلاعب</span>
        </p>
      </div>
    </aside>
  );
};