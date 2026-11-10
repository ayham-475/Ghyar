'use client';

import React from 'react';
import { Search, ChevronDown, Calendar } from 'lucide-react';

export const MovementsFilterBar = () => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-3 flex flex-wrap items-center gap-3 shadow-2xs animate-in fade-in duration-300"
      dir="rtl"
    >
      {/* فلتر المستودع */}
      <div className="relative min-w-[160px]">
        <select className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3 pl-8 text-[12.5px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
          <option>المستودع: الرئيسي</option>
          <option>الفرعي</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* حقل تصفية حسب الصنف */}
      <div className="flex-1 min-w-[200px] relative">
        <input
          type="text"
          placeholder="تصفية حسب الصنف..."
          className="w-full h-10 pr-10 pl-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold text-slate-700 transition-all"
        />
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
      </div>

      {/* فلتر العملية */}
      <div className="relative min-w-[140px]">
        <select className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3 pl-8 text-[12.5px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
          <option>العملية: الكل</option>
          <option>إضافة</option>
          <option>صرف</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* فلتر التاريخ: من */}
      <div className="relative min-w-[130px]">
         <div className="absolute right-3 top-3 z-10 pointer-events-none">
            <span className="text-[12px] font-bold text-slate-500">من:</span>
         </div>
         <input
           type="text"
           defaultValue="01/05/24"
           className="w-full h-10 pr-[38px] pl-9 rounded-xl border border-slate-200 bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-black text-[#0F172A] text-center"
           dir="ltr"
         />
         <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
      </div>

      {/* فلتر التاريخ: إلى */}
      <div className="relative min-w-[130px]">
         <div className="absolute right-3 top-3 z-10 pointer-events-none">
            <span className="text-[12px] font-bold text-slate-500">إلى:</span>
         </div>
         <input
           type="text"
           defaultValue="12/05/24"
           className="w-full h-10 pr-[38px] pl-9 rounded-xl border border-slate-200 bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-black text-[#0F172A] text-center"
           dir="ltr"
         />
         <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
      </div>

      {/* زر البحث الأزرق */}
      <button
        type="button"
        className="h-10 px-8 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors cursor-pointer shadow-sm shadow-blue-500/20"
      >
        بحث
      </button>
    </div>
  );
};