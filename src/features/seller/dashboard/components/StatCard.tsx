import React from 'react';
import Image from 'next/image';
import { ArrowLeft, Wallet, Package, ShoppingCart, ShoppingBag } from 'lucide-react';

// ---------------------------------------------------------
// 1. بطاقة الإحصائيات (StatCard)
// ---------------------------------------------------------
interface StatCardProps {
  title: string;
  value: string | number;
  unit: string;
  trend?: string;
  bg: string;
  trendColor?: string;
  icon: React.ReactNode;
  hasCoins?: boolean;
}

export const StatCard = ({ title, value, unit, trend, bg, trendColor, icon, hasCoins }: StatCardProps) => (
  <div className={`${bg} rounded-[24px] p-5 flex flex-col justify-between shadow-sm relative flex-1 min-w-[160px] h-[220px] overflow-hidden transition-transform hover:-translate-y-1`}>
    
    {/* الأيقونة والعنوان */}
    <div className="flex flex-col items-center mb-2 z-10">
      <div className="mb-3">
        {icon}
      </div>
      <h3 className="text-[13px] font-bold text-slate-800">{title}</h3>
    </div>
    
    {/* القيمة والوحدة والمؤشر */}
    <div className="text-center z-10 flex flex-col items-center">
      <div className="text-[26px] font-black text-[#0F172A] mb-1 tracking-tight">{value}</div>
      <div className="text-[12px] font-bold text-slate-600 mb-4">{unit}</div>
      
      {trend && (
        <div className={`inline-flex items-center justify-center px-3 py-1 rounded-full text-[11px] font-black ${trendColor} mx-auto`}>
          ↑ {trend}
        </div>
      )}
    </div>

    {/* رسمة العملات المعدنية المكدسة للبطاقة الأولى */}
    {hasCoins && (
      <div className="absolute left-3 bottom-3 flex items-end gap-0.5 opacity-90 drop-shadow-sm">
        {/* الكومة الصغيرة */}
        <div className="flex flex-col-reverse -space-y-1.5 space-y-reverse">
          <div className="w-[18px] h-[6px] bg-[#FBBF24] rounded-full border border-[#D97706] z-[3]"></div>
          <div className="w-[18px] h-[6px] bg-[#FCD34D] rounded-full border border-[#D97706] z-[2]"></div>
        </div>
        {/* الكومة المتوسطة */}
        <div className="flex flex-col-reverse -space-y-1.5 space-y-reverse">
          <div className="w-[18px] h-[6px] bg-[#FBBF24] rounded-full border border-[#D97706] z-[4]"></div>
          <div className="w-[18px] h-[6px] bg-[#FCD34D] rounded-full border border-[#D97706] z-[3]"></div>
          <div className="w-[18px] h-[6px] bg-[#FDE047] rounded-full border border-[#D97706] z-[2]"></div>
        </div>
        {/* الكومة الكبيرة */}
        <div className="flex flex-col-reverse -space-y-1.5 space-y-reverse">
          <div className="w-[18px] h-[6px] bg-[#FBBF24] rounded-full border border-[#D97706] z-[5]"></div>
          <div className="w-[18px] h-[6px] bg-[#FCD34D] rounded-full border border-[#D97706] z-[4]"></div>
          <div className="w-[18px] h-[6px] bg-[#FDE047] rounded-full border border-[#D97706] z-[3]"></div>
          <div className="w-[18px] h-[6px] bg-[#FEF08A] rounded-full border border-[#D97706] z-[2]"></div>
        </div>
      </div>
    )}
  </div>
);