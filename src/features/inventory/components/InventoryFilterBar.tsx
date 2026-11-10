'use client';

import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

export const InventoryFilterBar = () => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-3 flex flex-wrap items-center gap-3 shadow-2xs"
      dir="rtl"
    >
      {/* حقل البحث */}
      <div className="flex-1 min-w-[240px] relative">
        <input
          type="text"
          placeholder="ابحث باسم الصنف، رقم القطعة، أو الرف..."
          className="w-full h-10 pr-10 pl-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold text-slate-700 transition-all"
        />
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
      </div>

      {/* فلتر المستودع */}
      <FilterDropdown options={['المستودع: جميع المستودعات', 'المستودع الرئيسي', 'مستودع الفرع']} />

      {/* فلتر الفئة */}
      <FilterDropdown options={['الفئة: كل الفئات', 'فرامل', 'فلاتر', 'كهرباء']} />

      {/* فلتر الحالة */}
      <FilterDropdown options={['الحالة: الكل', 'متوفر (جيد)', 'منخفض', 'نافد تماماً']} />

      {/* زر التصفية */}
      <button
        type="button"
        className="h-10 px-6 bg-[#EFF6FF] hover:bg-blue-100 text-[#0057FF] border border-blue-200 rounded-xl text-[12.5px] font-black transition-colors cursor-pointer"
      >
        تصفية
      </button>
    </div>
  );
};

const FilterDropdown = ({ options }: { options: string[] }) => (
  <div className="relative min-w-[155px]">
    <select className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
      {options.map((opt, idx) => (
        <option key={idx}>{opt}</option>
      ))}
    </select>
    <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
  </div>
);