'use client';

import React from 'react';
import { Search, ChevronDown } from 'lucide-react';

interface WalletFilterBarProps {
  selectedCategory: string;
  onCategoryChange: (val: string) => void;
  selectedDirection: string;
  onDirectionChange: (val: string) => void;
  selectedGateway: string;
  onGatewayChange: (val: string) => void;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onResetFilters: () => void;
}

export const WalletFilterBar = ({
  selectedCategory,
  onCategoryChange,
  selectedDirection,
  onDirectionChange,
  selectedGateway,
  onGatewayChange,
  searchQuery,
  onSearchChange,
  onResetFilters,
}: WalletFilterBarProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-3 flex flex-wrap items-center gap-3 shadow-2xs"
      dir="rtl"
    >
      {/* 1. فلتر نوع المعاملة */}
      <div className="relative min-w-[185px]">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:bg-white focus:border-[#0057FF] cursor-pointer transition-all"
        >
          <option value="ALL">النوع: جميع المعاملات</option>
          <option value="ORDER_SETTLEMENT">إيداع صافي مبيعات</option>
          <option value="PAYOUT_TRANSFER">سحب أرباح وتحويل</option>
          <option value="CANCEL_COMPENSATION">تعويض رسوم طلب ملغي</option>
          <option value="RETURN_PENALTY">خصم رسوم مرتجع</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* 2. فلتر التدفق (وارد / صادر) */}
      <div className="relative min-w-[165px]">
        <select
          value={selectedDirection}
          onChange={(e) => onDirectionChange(e.target.value)}
          className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:bg-white focus:border-[#0057FF] cursor-pointer transition-all"
        >
          <option value="ALL">التدفق: وارد وصادر</option>
          <option value="in">وارد فقط (+ إيداع)</option>
          <option value="out">صادر فقط (- سحب/خصم)</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* 3. فلتر البوابة المالية */}
      <div className="relative min-w-[195px]">
        <select
          value={selectedGateway}
          onChange={(e) => onGatewayChange(e.target.value)}
          className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:bg-white focus:border-[#0057FF] cursor-pointer transition-all"
        >
          <option value="ALL">البوابة: الكل (الكريمي/جوالي)</option>
          <option value="محفظة الضمان (Escrow)">محفظة الضمان (Escrow)</option>
          <option value="بنك الكريمي (Kuraimi)">بنك الكريمي (Kuraimi)</option>
          <option value="محفظة جوالي (Jawali)">محفظة جوالي (Jawali)</option>
          <option value="محفظة ون كاش (OneCash)">محفظة ون كاش (OneCash)</option>
          <option value="تسوية إلغاء تلقائية">تسوية إلغاء تلقائية</option>
          <option value="لجنة النزاعات (غيار)">لجنة النزاعات (غيار)</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* 4. حقل البحث برقم المرجع أو الطلب */}
      <div className="flex-1 min-w-[220px] relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="رقم مرجع البوابة أو الطلب..."
          className="w-full h-10 pr-4 pl-10 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold text-slate-700 transition-all"
        />
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
      </div>

      {/* 5. زر التصفية / إعادة الضبط */}
      <button
        type="button"
        onClick={onResetFilters}
        className="h-10 px-7 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[12.5px] font-black transition-colors shadow-xs cursor-pointer"
      >
        تصفية
      </button>
    </div>
  );
};