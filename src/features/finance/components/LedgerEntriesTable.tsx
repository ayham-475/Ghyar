'use client';

import React from 'react';
import { ArrowUpLeft, ArrowDownRight } from 'lucide-react';
import { LedgerEntryItem } from '../types';

interface LedgerEntriesTableProps {
  entries: LedgerEntryItem[];
  selectedEntryId: string;
  onSelectEntry: (id: string) => void;
  currentPage: number;
  onPageChange: (page: number) => void;
  totalCount: number;
}

export const LedgerEntriesTable = ({
  entries,
  selectedEntryId,
  onSelectEntry,
  currentPage,
  onPageChange,
  totalCount,
}: LedgerEntriesTableProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col h-full justify-between"
      dir="rtl"
    >
      <div className="overflow-x-auto overflow-y-auto max-h-[600px] no-scrollbar">
        <div className="min-w-[760px]">
          
          {/* ترويسة الجدول الثابتة */}
          <div className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200/90 py-3.5 px-4 grid grid-cols-12 items-center text-[11.5px] font-extrabold text-slate-600">
            <div className="col-span-5 text-right">
              رقم وبيان المعاملة (<span dir="ltr">transaction_type</span>)
            </div>
            <div className="col-span-2 text-center">البوابة والمرجع</div>
            <div className="col-span-2 text-center">
              المبلغ (<span dir="ltr">amount_yer</span>)
            </div>
            <div className="col-span-2 text-center">الرصيد بعد الحركة</div>
            <div className="col-span-1 text-center">الحالة</div>
          </div>

          {/* صفوف القيود المحاسبية */}
          <div className="divide-y divide-slate-100 p-2 space-y-1.5">
            {entries.map((entry) => {
              const isSelected = entry.id === selectedEntryId;
              const isIncoming = entry.direction === 'in';
              const isPending = entry.status === 'معلق';

              return (
                <div
                  key={entry.id}
                  onClick={() => onSelectEntry(entry.id)}
                  className={`py-3 px-3.5 rounded-xl grid grid-cols-12 items-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#EFF6FF]/90 border-2 border-[#0057FF] shadow-2xs'
                      : entry.isHighlightedPending
                      ? 'bg-[#FFFBEB] hover:bg-[#FEF3C7]/60 border border-amber-200/80'
                      : 'bg-white hover:bg-slate-50/80 border border-transparent'
                  }`}
                >
                  {/* 1. رقم وبيان المعاملة (5 أعمدة) */}
                  <div className="col-span-5 flex items-start gap-3 pl-2">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isIncoming
                          ? 'bg-[#D1FAE5] text-[#059669]'
                          : 'bg-[#FEE2E2] text-[#DC2626]'
                      }`}
                    >
                      {isIncoming ? (
                        <ArrowDownRight className="w-4 h-4 stroke-[2.5]" />
                      ) : (
                        <ArrowUpLeft className="w-4 h-4 stroke-[2.5]" />
                      )}
                    </div>

                    <div className="text-right min-w-0 flex-1">
                      <p
                        className={`text-[12.5px] font-black truncate ${
                          isPending ? 'text-[#92400E]' : 'text-[#0F172A]'
                        }`}
                      >
                        {entry.title}
                      </p>
                      <p
                        className={`text-[10.5px] font-bold mt-0.5 truncate ${
                          isPending ? 'text-[#B45309]' : 'text-slate-500'
                        }`}
                        dir="ltr"
                      >
                        {entry.timestampText}
                      </p>
                      <p
                        className={`text-[10px] font-extrabold mt-0.5 truncate ${
                          entry.extraNoteColor === 'blue'
                            ? 'text-[#0057FF]'
                            : entry.extraNoteColor === 'amber'
                            ? 'text-[#D97706]'
                            : 'text-slate-400'
                        }`}
                      >
                        {entry.extraNote}
                      </p>
                    </div>
                  </div>

                  {/* 2. البوابة والمرجع (عمودان - مفصولة بوضوح بدون تداخل) */}
                  <div className="col-span-2 text-center px-1">
                    <p className="text-[11.5px] font-black text-[#0F172A] truncate">
                      {entry.gatewayShortName}
                    </p>
                    <p
                      className="text-[10.5px] font-extrabold text-[#0057FF] mt-0.5 truncate"
                      dir="ltr"
                    >
                      {entry.gatewayCode}
                    </p>
                  </div>

                  {/* 3. المبلغ (عمودان) */}
                  <div className="col-span-2 text-center">
                    <span
                      dir="ltr"
                      className={`text-[13.5px] font-black ${
                        isPending
                          ? 'text-[#D97706]'
                          : isIncoming
                          ? 'text-[#059669]'
                          : 'text-[#DC2626]'
                      }`}
                    >
                      {isIncoming ? '+' : '-'} {entry.amountYer.toLocaleString()}
                    </span>
                  </div>

                  {/* 4. الرصيد بعد الحركة (عمودان) */}
                  <div className="col-span-2 text-center">
                    <span
                      dir="ltr"
                      className={`text-[12.5px] font-black ${
                        isPending ? 'text-[#B45309]' : 'text-[#0F172A]'
                      }`}
                    >
                      {entry.balanceAfterText}
                    </span>
                  </div>

                  {/* 5. الحالة (عمود واحد) */}
                  <div className="col-span-1 flex justify-center">
                    {entry.status === 'مكتملة' ? (
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-[#D1FAE5] text-[#059669] text-[10.5px] font-black">
                        مكتملة
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-[#FEF3C7] text-[#D97706] text-[10.5px] font-black">
                        معلق
                      </span>
                    )}
                  </div>
                </div>
              );
            })}

            {entries.length === 0 && (
              <div className="py-12 text-center text-[13px] font-bold text-slate-400">
                لا توجد قيود محاسبية مطابقة لمعايير البحث.
              </div>
            )}
          </div>

        </div>
      </div>

      {/* شريط الترقيم السفلي */}
      <div className="border-t border-slate-100 px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white">
        <p className="text-[12px] font-bold text-slate-500">
          عرض 1 إلى {entries.length} من أصل {totalCount} قيد ومعاملة مالية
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