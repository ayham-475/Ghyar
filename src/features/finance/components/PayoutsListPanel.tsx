'use client';

import React from 'react';
import { PayoutFilterType, PayoutRequest } from '../types';

interface PayoutsListPanelProps {
  payouts: PayoutRequest[];
  totalCount: number;
  selectedPayoutId: string;
  onSelectPayout: (id: string) => void;
  activeFilter: PayoutFilterType;
  onFilterChange: (filter: PayoutFilterType) => void;
  onRetryRejectedPayout: () => void;
}

export const PayoutsListPanel = ({
  payouts,
  totalCount,
  selectedPayoutId,
  onSelectPayout,
  activeFilter,
  onFilterChange,
  onRetryRejectedPayout,
}: PayoutsListPanelProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-2xs flex flex-col justify-between h-full"
      dir="rtl"
    >
      <div>
        {/* الترويسة وأزرار الفلترة */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-[17px] font-black text-[#0F172A]">
            سجل طلبات سحب الأرباح
          </h2>

          <div className="flex items-center gap-1.5">
            {[
              { id: 'ALL', label: `الكل (${totalCount})` },
              { id: 'قيد المراجعة', label: 'قيد المراجعة' },
              { id: 'مكتمل', label: 'مكتمل' },
              { id: 'مرفوض', label: 'مرفوض' },
            ].map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => onFilterChange(tab.id as PayoutFilterType)}
                  className={`px-3.5 py-1.5 rounded-lg text-[11.5px] font-black border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#0057FF] text-white border-[#0057FF] shadow-2xs'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* عناوين الأعمدة */}
        <div className="bg-[#F8FAFC] border-y border-slate-200/80 py-2.5 px-4 grid grid-cols-12 items-center text-[11.5px] font-extrabold text-slate-500">
          <div className="col-span-5 text-right">رقم الطلب وطريقة السحب</div>
          <div className="col-span-2 text-center">المبلغ المطلوب</div>
          <div className="col-span-1 text-center">الرسوم</div>
          <div className="col-span-2 text-center">الصافي المحول</div>
          <div className="col-span-2 text-center">الحالة</div>
        </div>

        {/* قائمة الحوالات المزودة بـ no-scrollbar */}
        <div className="divide-y divide-slate-100 max-h-[380px] overflow-y-auto no-scrollbar py-1">
          {payouts.map((item) => {
            const isSelected = item.id === selectedPayoutId;
            const isRejected = item.status === 'مرفوض';
            const isCompleted = item.status === 'مكتمل';

            return (
              <div
                key={item.id}
                onClick={() => onSelectPayout(item.id)}
                className={`py-3.5 px-4 grid grid-cols-12 items-center transition-all cursor-pointer rounded-xl my-1 ${
                  isSelected
                    ? 'bg-[#EFF6FF]/90 border-2 border-[#0057FF] shadow-2xs'
                    : isRejected
                    ? 'bg-[#FFF5F5]/70 hover:bg-[#FFF5F5] border border-red-100'
                    : 'bg-white hover:bg-slate-50/80 border border-transparent'
                }`}
              >
                {/* 1. رقم الطلب وطريقة السحب */}
                <div className="col-span-5 text-right pr-1">
                  <p
                    className={`text-[13px] font-black ${
                      isSelected
                        ? 'text-[#0057FF]'
                        : isRejected
                        ? 'text-[#DC2626]'
                        : 'text-[#0F172A]'
                    }`}
                  >
                    <span>{item.methodName}</span>
                    {isSelected && <span> (محدد)</span>}
                    <span className="mx-1">•</span>
                    <span dir="ltr">{item.id}</span>
                  </p>

                  {isRejected ? (
                    <p className="text-[10.5px] font-black text-[#DC2626] mt-0.5">
                      {item.rejectionReason}
                    </p>
                  ) : (
                    <p
                      className="text-[10.5px] font-bold text-slate-500 mt-0.5"
                      dir="ltr"
                    >
                      ACC: {item.accountNumber} • {item.dateShort}{' '}
                      {isCompleted ? 'تم التحويل' : ''}
                    </p>
                  )}
                </div>

                {/* 2. المبلغ المطلوب */}
                <div
                  className="col-span-2 text-center text-[13px] font-black text-[#0F172A]"
                  dir="ltr"
                >
                  {item.requestedAmountYer.toLocaleString()}
                </div>

                {/* 3. الرسوم */}
                <div
                  className="col-span-1 text-center text-[12px] font-bold text-slate-500"
                  dir="ltr"
                >
                  {item.transferFeeYer === 0
                    ? '0.00'
                    : item.transferFeeYer.toLocaleString()}
                </div>

                {/* 4. الصافي المحول */}
                <div
                  className={`col-span-2 text-center text-[13.5px] font-black ${
                    isCompleted
                      ? 'text-[#059669]'
                      : isRejected
                      ? 'text-[#DC2626]'
                      : 'text-[#0F172A]'
                  }`}
                  dir="ltr"
                >
                  {item.netTransferredYer === 0
                    ? '0.00'
                    : item.netTransferredYer.toLocaleString()}
                </div>

                {/* 5. شارة الحالة */}
                <div className="col-span-2 flex justify-center">
                  {item.status === 'قيد المراجعة' && (
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#FEF3C7] text-[#D97706] text-[11px] font-black min-w-[78px]">
                      قيد المراجعة
                    </span>
                  )}
                  {item.status === 'مكتمل' && (
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#D1FAE5] text-[#059669] text-[11px] font-black min-w-[78px]">
                      مكتمل ✓
                    </span>
                  )}
                  {item.status === 'مرفوض' && (
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#FEE2E2] text-[#DC2626] text-[11px] font-black min-w-[78px]">
                      مرفوض !
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {payouts.length === 0 && (
            <div className="py-12 text-center text-[13px] font-bold text-slate-400">
              لا توجد طلبات سحب مطابقة لهذا الفلتر.
            </div>
          )}
        </div>
      </div>

      {/* صندوق التنبيه السفلي لتفاصيل الطلب المرفوض #PAY-398 */}
      <div className="mt-6 bg-[#FFF5F5] border border-red-200 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="text-right space-y-1 flex-1">
          <h4 className="text-[12.5px] font-black text-[#DC2626]">
            تفاصيل الطلب المرفوض <span dir="ltr">#PAY-398</span> (حقل{' '}
            <span dir="ltr">rejection_reason</span>):
          </h4>
          <p className="text-[11.5px] font-black text-[#B91C1C]">
            &quot;تم رفض التحويل لأن رقم محفظة جوالي المدخل مسجل باسم شخص آخر غير مالك المتجر.&quot;
          </p>
          <p className="text-[11px] font-bold text-slate-600">
            ملاحظة الإدارة (<span dir="ltr">admin_notes</span>): تم إعادة مبلغ 250,000 ريال بالكامل إلى رصيدك المتاح في المحفظة.
          </p>
        </div>

        <button
          type="button"
          onClick={onRetryRejectedPayout}
          className="px-4 py-2.5 bg-[#DC2626] hover:bg-red-700 text-white rounded-xl text-[12px] font-black transition-colors shrink-0 shadow-xs cursor-pointer"
        >
          تحديث الحساب وإعادة الطلب
        </button>
      </div>
    </div>
  );
};