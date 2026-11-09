import React from 'react';
import { HelpCircle, ShieldCheck, Zap } from 'lucide-react';
import Image from 'next/image';

export const SellerFooter = () => {
  return (
    <footer className="bg-gradient-to-r from-[#0A192F] to-[#112240] shrink-0 p-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-white relative overflow-hidden mt-6 mx-6 md:mx-8 mb-6 rounded-2xl shadow-xl shadow-[#0A192F]/10">
      
      {/* خلفية تجميلية للفوتر */}
      <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 pointer-events-none">
        {/* تخيل وجود نمط SVG هنا مطابق للصورة */}
        <div className="w-full h-full bg-[url('/pattern.svg')] bg-cover bg-no-repeat"></div>
      </div>

      <div className="flex flex-wrap items-center gap-x-8 gap-y-3 relative z-10">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-blue-300"/> 
          <span className="text-[11px] font-bold text-slate-200">دعم فني متميز على مدار الساعة</span>
        </div>
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400"/> 
          <span className="text-[11px] font-bold text-slate-200">أمان عالي في جميع المعاملات</span>
        </div>
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-400"/> 
          <span className="text-[11px] font-bold text-slate-200">سرعة في التنفيذ وتجهيز الطلبات</span>
        </div>
      </div>
      
      <div className="flex items-center gap-4 relative z-10">
        <span className="text-[12px] font-black text-white hidden sm:block">
          نصل بك إلى المزيد من العملاء .. AutoParts Pro
        </span>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-[#0A192F] px-4 py-2 rounded-xl text-[11px] font-black transition-colors shadow-md">
          تطوير متجرك الآن
        </button>
      </div>

    </footer>
  );
};