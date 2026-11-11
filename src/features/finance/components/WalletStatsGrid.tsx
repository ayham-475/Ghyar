import React from 'react';
import { Wallet } from 'lucide-react';
import { WalletSummaryStats } from '../types';

interface WalletStatsGridProps {
  stats: WalletSummaryStats;
}

export const WalletStatsGrid = ({ stats }: WalletStatsGridProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="rtl">
      
      {/* 1. بطاقة الرصيد المتاح للسحب الفوري (الكحلية الداكنة) */}
      <div className="bg-gradient-to-l from-[#0A1628] to-[#0F2537] rounded-2xl p-4 text-white shadow-sm border border-slate-800 flex items-center justify-between relative overflow-hidden">
        <div className="z-10 text-right flex-1">
          <p className="text-[11.5px] font-bold text-slate-300 mb-1.5">
            الرصيد المتاح للسحب الفوري (<span dir="ltr">balance_yer</span>)
          </p>
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-[26px] font-black tracking-tight text-white leading-none">
              {stats.availableBalanceYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#10B981]">ريال يمني</span>
          </div>
          <p className="text-[10.5px] font-bold text-slate-300">
            حالة المحفظة:{' '}
            <span className="text-[#10B981] font-black">
              نشطة ({stats.walletStatus})
            </span>{' '}
            • جاهز للتحويل البنكي
          </p>
        </div>

        {/* أيقونة المحفظة الخضراء الدائرية */}
        <div className="w-11 h-11 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center shrink-0 mr-2">
          <Wallet className="w-5 h-5 text-[#10B981]" />
        </div>
      </div>

      {/* 2. بطاقة الرصيد المعلق (held_balance) */}
      <div className="bg-[#FFFDF7] rounded-2xl border border-amber-200/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-[#B45309] mb-1.5">
            الرصيد المعلق (<span dir="ltr">held_balance</span>)
          </p>
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-[25px] font-black leading-none text-[#D97706]">
              {stats.heldBalanceYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#D97706]">ريال</span>
          </div>
          <p className="text-[11px] font-bold text-slate-500">
            طلبات قيد التسليم أو فترة الضمان
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-[#F59E0B] shrink-0" />
      </div>

      {/* 3. بطاقة صافي أرباح المبيعات (هذا الشهر) */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-slate-600 mb-1.5">
            صافي أرباح المبيعات (هذا الشهر)
          </p>
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-[25px] font-black leading-none text-[#0F172A]">
              {stats.monthlyNetSalesYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-black text-[#0284C7]">ريال</span>
          </div>
          <p className="text-[11px] font-black text-[#0284C7]">
            بعد خصم عمولة المنصة ({stats.platformCommissionRate}%)
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-[#0EA5E9] shrink-0" />
      </div>

      {/* 4. بطاقة إجمالي الأرباح المسحوبة */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-4 flex items-center justify-between shadow-2xs">
        <div className="flex-1 text-right pl-3">
          <p className="text-[12px] font-extrabold text-slate-600 mb-1.5">
            إجمالي الأرباح المسحوبة
          </p>
          <div className="flex items-baseline gap-1.5 mb-2">
            <span className="text-[25px] font-black leading-none text-[#1E293B]">
              {stats.totalWithdrawnYer.toLocaleString()}
            </span>
            <span className="text-[12px] font-bold text-slate-500">ريال</span>
          </div>
          <p className="text-[11px] font-bold text-slate-500">
            عبر {stats.completedPayoutsCount} حوالات بنكية مكتملة
          </p>
        </div>
        <div className="w-1.5 h-16 rounded-full bg-slate-400 shrink-0" />
      </div>

    </div>
  );
};