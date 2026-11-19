'use client';

import React from 'react';
import Link from 'next/link';
import { HeadphonesIcon, ShieldCheck, Zap, ArrowLeft } from 'lucide-react';

export const SellerFooter = () => {
  return (
    <footer
      className="w-full lg:h-[84px] rounded-2xl flex flex-col lg:flex-row overflow-hidden shadow-md border border-slate-200/90 mt-6 mb-20 lg:mb-0 shrink-0 relative"
      dir="rtl"
    >
      {/* القسم الأيمن الفاتح (المميزات) */}
      <div className="w-full lg:w-[56%] bg-[#F0F7FF] grid grid-cols-1 sm:grid-cols-3 lg:flex items-center justify-around gap-3 sm:gap-2 p-4 sm:px-6 lg:py-0 relative">
        {/* الفاصل المائل يظهر فقط في الحاسوب */}
        <div className="hidden lg:block absolute left-[-20px] top-0 bottom-0 w-[40px] bg-[#0A1128] -skew-x-[20deg] z-10" />

        <div className="flex items-center gap-3 z-0 bg-white/70 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <HeadphonesIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[#0A1128]" />
          </div>
          <p className="text-[11.5px] sm:text-[12px] font-black text-[#0A1128] leading-snug">
            دعم فني متميز
            <br className="hidden sm:inline" /> على مدار الساعة
          </p>
        </div>

        <div className="hidden lg:block w-px h-10 bg-blue-200/70 z-0" />

        <div className="flex items-center gap-3 z-0 bg-white/70 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#0A1128]" />
          </div>
          <p className="text-[11.5px] sm:text-[12px] font-black text-[#0A1128] leading-snug">
            أمان عالي
            <br className="hidden sm:inline" /> في جميع المعاملات
          </p>
        </div>

        <div className="hidden lg:block w-px h-10 bg-blue-200/70 z-0" />

        <div className="flex items-center gap-3 z-0 bg-white/70 sm:bg-transparent p-2.5 sm:p-0 rounded-xl">
          <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
            <Zap className="w-4 h-4 sm:w-5 sm:h-5 text-[#0A1128]" />
          </div>
          <p className="text-[11.5px] sm:text-[12px] font-black text-[#0A1128] leading-snug">
            سرعة في التنفيذ
            <br className="hidden sm:inline" /> وتجهيز الطلبات
          </p>
        </div>
      </div>

      {/* القسم الأيسر الداكن (الإعلان) */}
      <div className="w-full lg:w-[44%] bg-[#0A1128] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 sm:px-6 lg:pl-6 lg:pr-10 relative overflow-hidden">
        <div className="relative z-10 flex flex-col items-start lg:mr-3">
          <p className="text-[13px] sm:text-[14px] font-black text-white mb-2 leading-snug">
            نصل بك إلى المزيد من العملاء .. غِـيَـار برو
          </p>
          <Link
            href="/seller/store"
            className="bg-[#FDE047] hover:bg-yellow-400 text-[#0A1128] px-4 py-2 lg:py-1.5 rounded-full text-[12px] font-black transition-all active:scale-95 flex items-center gap-1.5"
          >
            <span>تطوير متجرك الآن</span>
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={3} />
          </Link>
        </div>

        {/* الأشكال الهندسية الخلفية */}
        <div className="hidden sm:flex lg:absolute lg:left-0 lg:top-0 lg:bottom-0 w-[160px] items-center justify-end gap-2 opacity-75 pointer-events-none">
          <div className="w-14 h-14 rounded-full bg-slate-700/50 flex items-center justify-center border-4 border-slate-600/30 shadow-inner relative">
            <div className="w-5 h-5 rounded-full bg-[#0A1128] border-2 border-slate-500/50" />
            <div className="absolute top-1.5 w-1.5 h-1.5 bg-white/20 rounded-full" />
            <div className="absolute bottom-1.5 w-1.5 h-1.5 bg-white/20 rounded-full" />
            <div className="absolute left-1.5 w-1.5 h-1.5 bg-white/20 rounded-full" />
            <div className="absolute right-1.5 w-1.5 h-1.5 bg-white/20 rounded-full" />
          </div>

          <div className="w-9 h-11 bg-orange-600 rounded-sm border-2 border-orange-700 flex flex-col justify-evenly p-0.5">
            <div className="w-full h-[2px] bg-orange-900/40" />
            <div className="w-full h-[2px] bg-orange-900/40" />
            <div className="w-full h-[2px] bg-orange-900/40" />
            <div className="w-full h-[2px] bg-orange-900/40" />
          </div>

          <svg
            width="36"
            height="28"
            viewBox="0 0 40 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="opacity-50"
          >
            <path
              d="M2 15 C 8 5, 12 25, 20 15 C 28 5, 32 25, 38 15"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </footer>
  );
};