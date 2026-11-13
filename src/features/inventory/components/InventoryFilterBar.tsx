// src/features/inventory/components/InventoryFilterBar.tsx
'use client';

import React from 'react';
import { Search, ChevronDown, X } from 'lucide-react';

interface InventoryFilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  warehouseFilter: string;
  onWarehouseChange: (val: string) => void;
  categoryFilter: string;
  onCategoryChange: (val: string) => void;
  statusFilter: string;
  onStatusChange: (val: string) => void;
  onReset: () => void;
}

export const InventoryFilterBar = ({
  searchQuery,
  onSearchChange,
  warehouseFilter,
  onWarehouseChange,
  categoryFilter,
  onCategoryChange,
  statusFilter,
  onStatusChange,
  onReset,
}: InventoryFilterBarProps) => {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    warehouseFilter !== 'الكل' ||
    categoryFilter !== 'الكل' ||
    statusFilter !== 'الكل';

  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 p-3 flex flex-wrap items-center gap-3 shadow-2xs"
      dir="rtl"
    >
      {/* حقل البحث الفوري (الاسم، SKU، OEM، أو رمز الرف) */}
      <div className="flex-1 min-w-[240px] relative">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="ابحث باسم الصنف، رقم القطعة (OEM/SKU)، أو رمز الرف (B-ING-70)..."
          className="w-full h-10 pr-10 pl-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold text-slate-700 transition-all"
        />
        <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
      </div>

      {/* فلتر المستودع */}
      <FilterDropdown
        label="المستودع:"
        value={warehouseFilter}
        onChange={onWarehouseChange}
        options={['الكل', 'المستودع الرئيسي', 'مستودع الفرع']}
      />

      {/* فلتر الفئة */}
      <FilterDropdown
        label="الفئة:"
        value={categoryFilter}
        onChange={onCategoryChange}
        options={['الكل', 'فرامل', 'فلاتر', 'كهرباء', 'سيور وتبريد']}
      />

      {/* فلتر الحالة */}
      <FilterDropdown
        label="الحالة:"
        value={statusFilter}
        onChange={onStatusChange}
        options={['الكل', 'متوفر (جيد)', 'منخفض', 'نافد تماماً']}
      />

      {/* زر مسح الفلاتر يظهر تلقائياً عند التصفية */}
      {hasActiveFilters && (
        <button
          type="button"
          onClick={onReset}
          className="h-10 px-4 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-xl text-[12px] font-black flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
          مسح التصفية
        </button>
      )}
    </div>
  );
};

interface FilterDropdownProps {
  label: string;
  value: string;
  onChange: (val: string) => void;
  options: string[];
}

const FilterDropdown = ({ label, value, onChange, options }: FilterDropdownProps) => (
  <div className="relative min-w-[165px]">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 appearance-none bg-white border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer"
    >
      {options.map((opt, idx) => (
        <option key={idx} value={opt}>
          {opt === 'الكل' ? `${label} الكل` : opt}
        </option>
      ))}
    </select>
    <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
  </div>
);