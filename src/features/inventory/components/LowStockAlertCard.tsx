'use client';

import React from 'react';
import { InventoryItem } from '../types';

interface LowStockAlertCardProps {
  item: InventoryItem;
}

export const LowStockAlertCard = ({ item }: LowStockAlertCardProps) => {
  const isCritical = item.availableQty === 0;

  return (
    <div
      className={`bg-white rounded-2xl px-6 py-4 grid grid-cols-12 items-center border transition-all hover:shadow-xs ${
        isCritical ? 'border-red-200' : 'border-slate-200/90'
      }`}
      dir="rtl"
    >
      {/* الصنف والرقم المرجعي (5 أعمدة) */}
      <div className="col-span-5 flex items-center gap-4">
        {/* أيقونة هوب الفرامل كما في التصميم */}
        <div className="w-12 h-12 rounded-xl bg-[#F1F5F9] border border-slate-200/80 flex items-center justify-center shrink-0">
          <div className="w-7 h-7 rounded-full bg-slate-700 border-[3px] border-slate-500 flex items-center justify-center relative">
            <div className="w-2.5 h-2.5 rounded-full bg-white" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-500" />
          </div>
        </div>
        <div className="text-right">
          <h4 className="text-[15px] font-black text-[#0F172A]">{item.name}</h4>
          <p className="text-[11.5px] font-bold text-slate-500 mt-0.5">
            <span>الرف: {item.location}</span>
            <span className="mx-1.5">•</span>
            <span dir="ltr">SKU: {item.sku}</span>
          </p>
        </div>
      </div>

      {/* 2. الكمية المتبقية (عمودان) */}
      <div className="col-span-2 text-center">
        <span
          className={`text-[18px] font-black ${
            isCritical ? 'text-red-600' : 'text-orange-500'
          }`}
        >
          {item.availableQty}
        </span>
      </div>

      {/* 3. الحد الأدنى المطلوب (عمودان) */}
      <div className="col-span-2 text-center">
        <span className="text-[15px] font-black text-slate-600">{item.minQty}</span>
      </div>

      {/* 4. مستوى التنبيه (عمودان) */}
      <div className="col-span-1 text-center">
        <span
          className={`inline-flex items-center justify-center min-w-[95px] px-3 py-1.5 rounded-xl text-[12px] font-black ${
            isCritical
              ? 'bg-[#FEE2E2] text-[#DC2626]'
              : 'bg-[#FEF3C7] text-[#D97706]'
          }`}
        >
          {isCritical ? 'نافد (حرج)' : 'منخفض'}
        </span>
      </div>

      {/* 5. إجراء التغذية السريع (عمودان) */}
      <div className="col-span-2 flex justify-end">
        <button
          type="button"
          className={`w-full max-w-[145px] py-2.5 rounded-xl text-[12.5px] font-black transition-all cursor-pointer ${
            isCritical
              ? 'bg-[#0057FF] hover:bg-blue-700 text-white shadow-xs shadow-blue-500/20'
              : 'bg-[#EFF6FF] hover:bg-blue-100 text-[#0057FF] border border-blue-200'
          }`}
        >
          {isCritical ? '+ تغذية عاجلة' : '+ تغذية المخزون'}
        </button>
      </div>
    </div>
  );
};

export const LowStockAlertsList = ({ items }: { items: InventoryItem[] }) => {
  return (
    <div className="space-y-3" dir="rtl">
      {/* شريط عناوين الأعمدة الرمادي المنفصل */}
      <div className="bg-[#E9EEF5] rounded-xl px-6 py-3.5 grid grid-cols-12 items-center text-[12.5px] font-extrabold text-slate-700">
        <div className="col-span-5 text-right">الصنف والرقم المرجعي</div>
        <div className="col-span-2 text-center">الكمية المتبقية</div>
        <div className="col-span-2 text-center">الحد الأدنى المطلوب</div>
        <div className="col-span-1 text-center">مستوى التنبيه</div>
        <div className="col-span-2 text-center">إجراء التغذية السريع</div>
      </div>

      {/* قائمة البطاقات الفردية (إضافة السكرول المخفي هنا لضمان عدم تجاوز القائمة للشاشة) */}
      <div className="space-y-3 overflow-y-auto max-h-[500px] no-scrollbar">
        {items.map((item, idx) => (
          <LowStockAlertCard key={`${item.id}-${idx}`} item={item} />
        ))}
      </div>
    </div>
  );
};