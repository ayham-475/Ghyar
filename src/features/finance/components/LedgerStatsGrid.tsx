import React from 'react';
import { LedgerSummaryStats } from '../types';

interface LedgerStatsGridProps {
  stats: LedgerSummaryStats;
}

export const LedgerStatsGrid = ({ stats }: LedgerStatsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="rtl">
      
      {/* 1. إجمالي التدفقات الواردة (Credit +) */}
      <div className="bg-white rounded-2xl border border-emerald-300/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-[#059669] mb-1.5">
            إجمالي التدفقات الواردة (<span dir="ltr">Credit +</span>)
          </p>
          <div className="flex items-baseline gap-1.5 mb-1.5">
            <span className="text-[24px] font-black leading-none text-[#059669]" dir="ltr">
              + {stats.totalCreditYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#059669]">ريال</span>
          </div>
          <p className="text-[11px] font-bold text-slate-500">
            مبيعات مكتملة وتعويضات تجهيز
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-[#10B981] shrink-0" />
      </div>

      {/* 2. إجمالي التدفقات الصادرة (Debit -) */}
      <div className="bg-white rounded-2xl border border-red-200/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-[#DC2626] mb-1.5">
            إجمالي التدفقات الصادرة (<span dir="ltr">Debit -</span>)
          </p>
          <div className="flex items-baseline gap-1.5 mb-1.5">
            <span className="text-[24px] font-black leading-none text-[#DC2626]" dir="ltr">
              - {stats.totalDebitYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#DC2626]">ريال</span>
          </div>
          <p className="text-[11px] font-bold text-slate-500">
            سحب أرباح، عمولات المنصة، ومرتجعات
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-[#EF4444] shrink-0" />
      </div>

      {/* 3. الرصيد التراكمي المستقر (balance) */}
      <div className="bg-white rounded-2xl border border-blue-300/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-[#1E3A8A] mb-1.5">
            الرصيد التراكمي المستقر (<span dir="ltr">balance</span>)
          </p>
          <div className="flex items-baseline gap-1.5 mb-1.5">
            <span className="text-[24px] font-black leading-none text-[#0057FF]" dir="ltr">
              {stats.stableBalanceYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#0057FF]">ريال</span>
          </div>
          <p className="text-[11px] font-bold text-slate-500">
            الرصيد الفعلي بعد حركة <span dir="ltr">{stats.lastTrxId}</span>
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-[#0057FF] shrink-0" />
      </div>

      {/* 4. معاملات قيد التسوية (held / pending) */}
      <div className="bg-white rounded-2xl border border-amber-300/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-[#D97706] mb-1.5">
            معاملات قيد التسوية (<span dir="ltr">held / pending</span>)
          </p>
          <div className="flex items-baseline gap-1.5 mb-1.5">
            <span className="text-[24px] font-black leading-none text-[#D97706]" dir="ltr">
              {stats.heldPendingYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#D97706]">ريال</span>
          </div>
          <p className="text-[11px] font-bold text-slate-500">
            {stats.pendingReceiptsCount} إيصالات سداد بانتظار إتمام التسليم
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-[#F59E0B] shrink-0" />
      </div>

    </div>
  );
};