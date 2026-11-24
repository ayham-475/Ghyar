'use client';

import React from 'react';
import { Search, ChevronDown, Calendar } from 'lucide-react';

interface LedgerFilterBarProps {
  selectedCategory: string;
  onCategoryChange: (val: string) => void;
  selectedDirection: string;
  onDirectionChange: (val: string) => void;
  selectedGateway: string;
  onGatewayChange: (val: string) => void;
  dateRange: string;
  onDateRangeChange: (val: string) => void;
  referenceQuery: string;
  onReferenceQueryChange: (val: string) => void;
}

export const LedgerFilterBar = ({
  selectedCategory,
  onCategoryChange,
  selectedDirection,
  onDirectionChange,
  selectedGateway,
  onGatewayChange,
  dateRange,
  onDateRangeChange,
  referenceQuery,
  onReferenceQueryChange,
}: LedgerFilterBarProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-3 flex flex-wrap items-center gap-3 shadow-2xs"
      dir="rtl"
    >
      {/* 1. النوع: كل المعاملات */}
      <div className="relative min-w-[175px]">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer"
        >
          <option value="ALL">النوع: كل المعاملات</option>
          <option value="ORDER_SETTLEMENT">إيداع صافي مبيعات</option>
          <option value="PLATFORM_COMMISSION">اقتطاع عمولة المنصة (5%)</option>
          <option value="PAYOUT_TRANSFER">سحب أرباح لحساب التاجر</option>
          <option value="ESCROW_RECEIPT">إيصال سداد معلق بالضمان</option>
          <option value="CANCEL_COMPENSATION">تعويض أجور فك وتجهيز</option>
          <option value="RETURN_PENALTY">خصم رسوم توصيل عكسي</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* 2. الاتجاه: وارد وصادر */}
      <div className="relative min-w-[155px]">
        <select
          value={selectedDirection}
          onChange={(e) => onDirectionChange(e.target.value)}
          className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer"
        >
          <option value="ALL">الاتجاه: وارد وصادر</option>
          <option value="in">وارد فقط (+ Credit)</option>
          <option value="out">صادر فقط (- Debit)</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* 3. البوابة: جميع البوابات */}
      <div className="relative min-w-[165px]">
        <select
          value={selectedGateway}
          onChange={(e) => onGatewayChange(e.target.value)}
          className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer"
        >
          <option value="ALL">البوابة: جميع البوابات</option>
          <option value="محفظة جوالي">محفظة جوالي</option>
          <option value="بنك الكريمي">بنك الكريمي</option>
          <option value="محفظة ون كاش">محفظة ون كاش</option>
          <option value="قيد تسوية آلي">قيد تسوية آلي</option>
          <option value="محفظة الضمان">محفظة الضمان</option>
          <option value="إدارة النزاعات">إدارة النزاعات</option>
          <option value="سداد نقدي (كاش)">سداد نقدي (كاش)</option>
        </select>
        <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
      </div>

      {/* 4. النطاق الزمني */}
      <div className="relative min-w-[185px]">
        <input
          type="  text"
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
          className="w-full h-10 pl-9 pr-3.5 rounded-xl border border-slate-200 bg-white focus:border-[#0057FF] outline-none text-[12px] font-black text-[#0F172A] text-center"
          dir="ltr"
        />
        <Calendar className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
      </div>

      {/* 5. البحث برقم المرجع (gateway_reference) */}
      <div className="flex-1 min-w-[210px] relative">
        <input
          type="text"
          value={referenceQuery}
          onChange={(e) => onReferenceQueryChange(e.target.value)}
          placeholder="رقم المرجع (gateway_reference)..."
          className="w-full h-10 pr-9 pl-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12px] font-bold text-slate-700 transition-all"
        />
        <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
      </div>
    </div>
  );
};