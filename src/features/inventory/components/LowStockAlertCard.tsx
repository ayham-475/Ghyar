// src/features/inventory/components/LowStockAlertsList.tsx
'use client';

import React, { useState } from 'react';
import { AlertCircle, MapPin, Check, Plus } from 'lucide-react';
import { InventoryItem } from '../types';

interface LowStockAlertCardProps {
  item: InventoryItem;
  onRestock: (id: string, addedQty: number) => void;
}

export const LowStockAlertCard = ({ item, onRestock }: LowStockAlertCardProps) => {
  const isCritical = item.availableQty === 0;
  const recommendedOrderQty = Math.max(item.minQty * 2 - item.availableQty, item.minQty);
  const [isEditing, setIsEditing] = useState(false);
  const [inputQty, setInputQty] = useState<number>(recommendedOrderQty);

  const handleConfirmRestock = () => {
    if (inputQty > 0) {
      onRestock(item.id, inputQty);
      setIsEditing(false);
    }
  };

  return (
    <div
      className={`bg-white rounded-2xl px-6 py-4 grid grid-cols-12 items-center border transition-all hover:shadow-xs ${
        isCritical ? 'border-red-200 bg-red-50/10' : 'border-slate-200/90'
      }`}
      dir="rtl"
    >
      {/* 1. الصنف والرقم المرجعي وموقع الرف البارز (5 أعمدة) */}
      <div className="col-span-5 flex items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-[#F1F5F9] border border-slate-200/80 flex items-center justify-center shrink-0">
          <div className="w-7 h-7 rounded-full bg-slate-700 border-[3px] border-slate-500 flex items-center justify-center relative">
            <div className="w-2.5 h-2.5 rounded-full bg-white" />
            <div className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-orange-500" />
          </div>
        </div>
        <div className="text-right">
          <h4 className="text-[15px] font-black text-[#0F172A]">{item.name}</h4>
          <div className="flex flex-wrap items-center gap-2 mt-1">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-blue-50 text-[#0057FF] border border-blue-200 rounded-md text-[11px] font-black">
              <MapPin className="w-3 h-3" />
              الرف: <span dir="ltr">{item.location}</span>
            </span>
            <span className="text-[11.5px] font-bold text-slate-500" dir="ltr">
              SKU: {item.sku}
            </span>
          </div>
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
        <p className="text-[10px] font-bold text-slate-400">
          الكمية المقترح طلبها: +{recommendedOrderQty}
        </p>
      </div>

      {/* 3. الحد الأدنى المطلوب (عمودان) */}
      <div className="col-span-2 text-center">
        <span className="text-[15px] font-black text-slate-600">{item.minQty}</span>
      </div>

      {/* 4. مستوى التنبيه (عمود واحد) */}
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

      {/* 5. إجراء التغذية السريع التفاعلي (عمودان) */}
      <div className="col-span-2 flex justify-end">
        {!isEditing ? (
          <button
            type="button"
            onClick={() => setIsEditing(true)}
            className={`w-full max-w-[145px] py-2.5 rounded-xl text-[12.5px] font-black transition-all flex items-center justify-center gap-1 cursor-pointer ${
              isCritical
                ? 'bg-[#0057FF] hover:bg-blue-700 text-white shadow-xs shadow-blue-500/20'
                : 'bg-[#EFF6FF] hover:bg-blue-100 text-[#0057FF] border border-blue-200'
            }`}
          >
            <Plus className="w-3.5 h-3.5 stroke-[3]" />
            <span>{isCritical ? 'تغذية عاجلة' : 'تغذية المخزون'}</span>
          </button>
        ) : (
          <div className="flex items-center gap-1.5 bg-slate-50 p-1 rounded-xl border border-blue-300">
            <input
              type="number"
              min={1}
              value={inputQty}
              onChange={(e) => setInputQty(Number(e.target.value))}
              className="w-16 h-8 px-2 rounded-lg bg-white border border-slate-200 text-center text-[13px] font-black text-[#0F172A] outline-none"
              dir="ltr"
            />
            <button
              type="button"
              onClick={handleConfirmRestock}
              title="اعتماد التغذية"
              className="w-8 h-8 rounded-lg bg-[#059669] hover:bg-emerald-700 text-white flex items-center justify-center cursor-pointer"
            >
              <Check className="w-4 h-4 stroke-[3]" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

interface LowStockAlertsListProps {
  items: InventoryItem[];
  onRestock: (id: string, addedQty: number) => void;
}

export const LowStockAlertsList = ({ items, onRestock }: LowStockAlertsListProps) => {
  return (
    <div className="space-y-4 animate-in fade-in duration-300" dir="rtl">
      {/* شريط التنبيه الأحمر المطابق للصورة */}
      <div className="bg-[#FEF2F2] border border-red-200 rounded-2xl p-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-full bg-red-600 text-white flex items-center justify-center shrink-0 shadow-xs">
            <AlertCircle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-[14px] font-black text-red-700">
              تنبيه: لديك {items.length} أصناف وصلت إلى الحد الأدنى أو نفدت تماماً من المستودع الرئيسي
            </h3>
            <p className="text-[12px] font-bold text-red-600/90 mt-0.5">
              يرجى تغذية المخزون أو تصدير أمر شراء للموردين لضمان استمرار ظهور هذه القطع للعملاء في نتائج البحث ومقارنة العروض.
            </p>
          </div>
        </div>
      </div>

      {/* شريط عناوين الأعمدة الرمادي المنفصل */}
      <div className="bg-[#E9EEF5] rounded-xl px-6 py-3.5 grid grid-cols-12 items-center text-[12.5px] font-extrabold text-slate-700">
        <div className="col-span-5 text-right">الصنف والرقم المرجعي وموقع الرف</div>
        <div className="col-span-2 text-center">الكمية المتبقية</div>
        <div className="col-span-2 text-center">الحد الأدنى المطلوب</div>
        <div className="col-span-1 text-center">مستوى التنبيه</div>
        <div className="col-span-2 text-left pl-4">إجراء التغذية السريع</div>
      </div>

      {/* قائمة البطاقات */}
      <div className="space-y-3 overflow-y-auto max-h-[500px] no-scrollbar">
        {items.map((item, idx) => (
          <LowStockAlertCard key={`${item.id}-${idx}`} item={item} onRestock={onRestock} />
        ))}
      </div>
    </div>
  );
};