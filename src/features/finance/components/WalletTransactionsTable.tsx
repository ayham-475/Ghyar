'use client';

import React from 'react';
import { ArrowUpLeft, ArrowDownRight } from 'lucide-react';
import { WalletTransaction, ReferenceBadgeType } from '../types';

interface WalletTransactionsTableProps {
  transactions: WalletTransaction[];
  totalCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

const REF_BADGE_STYLES: Record<ReferenceBadgeType, string> = {
  order: 'bg-[#EFF6FF] text-[#0057FF] border-blue-200/60',
  payout: 'bg-[#F1F5F9] text-[#334155] border-slate-200/80',
  cancel: 'bg-[#FEF3C7] text-[#D97706] border-amber-200/60',
  return: 'bg-[#FEE2E2] text-[#DC2626] border-red-200/60',
};

export const WalletTransactionsTable = ({
  transactions,
  totalCount,
  currentPage,
  onPageChange,
}: WalletTransactionsTableProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col"
      dir="rtl"
    >
      {/* حاوية الجدول مع السكرول المخفي والناعم no-scrollbar */}
      <div className="overflow-x-auto overflow-y-auto max-h-[440px] no-scrollbar scroll-smooth">
        <table className="w-full text-right border-collapse min-w-[980px]">
          
          {/* ترويسة الجدول الثابتة */}
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200/90">
            <tr>
              <th className="py-3.5 px-6 text-[12px] font-extrabold text-slate-600">
                رقم ونوع المعاملة (<span dir="ltr">transaction_type</span>)
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                المرجع المرتبط
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                بوابة الدفع والمرجع
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                المبلغ والاتجاه (<span dir="ltr">amount</span>)
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الرصيد بعد الحركة
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الحالة
              </th>
              <th className="py-3.5 px-6 text-[12px] font-extrabold text-slate-600 text-center">
                التاريخ
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {transactions.map((trx, idx) => {
              const isIncoming = trx.direction === 'in';

              return (
                <tr
                  key={`${trx.id}-${idx}`}
                  className="hover:bg-slate-50/70 transition-colors bg-white"
                >
                  {/* 1. رقم ونوع المعاملة */}
                  <td className="py-4 px-6 align-middle">
                    <div className="flex items-center gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                          isIncoming
                            ? 'bg-[#D1FAE5] text-[#059669]'
                            : 'bg-[#FEE2E2] text-[#DC2626]'
                        }`}
                      >
                        {isIncoming ? (
                          <ArrowUpLeft className="w-4 h-4 stroke-[2.5]" />
                        ) : (
                          <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
                        )}
                      </div>
                      <div>
                        <p className="text-[13.5px] font-black text-[#0F172A]">
                          {trx.title}
                        </p>
                        <p className="text-[11px] font-bold text-slate-400 mt-0.5">
                          {trx.subtitle}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* 2. المرجع المرتبط */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      dir="ltr"
                      className={`inline-flex items-center justify-center px-3 py-1 rounded-lg text-[11.5px] font-black border ${
                        REF_BADGE_STYLES[trx.relatedRefType]
                      }`}
                    >
                      {trx.relatedRefLabel}
                    </span>
                  </td>

                  {/* 3. بوابة الدفع والمرجع */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[12.5px] font-black text-[#0F172A]">
                      {trx.gatewayName}
                    </p>
                    <p
                      className="text-[10.5px] font-bold text-slate-400 mt-0.5"
                      dir="ltr"
                    >
                      {trx.gatewayRef}
                    </p>
                  </td>

                  {/* 4. المبلغ والاتجاه */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      dir="ltr"
                      className={`text-[14px] font-black ${
                        isIncoming ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {isIncoming ? '+' : '-'} {trx.amountYer.toLocaleString()} YER
                    </span>
                  </td>

                  {/* 5. الرصيد بعد الحركة */}
                  <td
                    className="py-4 px-4 align-middle text-center text-[13.5px] font-black text-[#0F172A]"
                    dir="ltr"
                  >
                    {trx.balanceAfterYer.toLocaleString()}
                  </td>

                  {/* 6. الحالة */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span className="inline-flex items-center justify-center px-3 py-1 rounded-lg bg-[#D1FAE5] text-[#059669] text-[11px] font-black">
                      {trx.status}
                    </span>
                  </td>

                  {/* 7. التاريخ */}
                  <td
                    className="py-4 px-6 align-middle text-center text-[12px] font-bold text-slate-500"
                    dir="ltr"
                  >
                    {trx.date}
                  </td>
                </tr>
              );
            })}

            {transactions.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="py-12 text-center text-[13px] font-bold text-slate-400"
                >
                  لا توجد معاملات مالية مطابقة لمعايير التصفية المحددة.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* شريط الترقيم السفلي */}
      <div className="border-t border-slate-100 px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white">
        <p className="text-[12px] font-bold text-slate-500">
          عرض 1 إلى {transactions.length} من أصل {totalCount} حركة مالية مسجلة في المحفظة
        </p>

        <div className="flex items-center gap-1.5" dir="ltr">
          {[3, 2, 1].map((page) => (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-black border transition-all cursor-pointer ${
                currentPage === page
                  ? 'bg-[#0057FF] text-white border-[#0057FF] shadow-2xs'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};