'use client';

import React from 'react';
import { ChevronDown, AlertCircle } from 'lucide-react';

export const InventoryPricingSection = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 w-[400px] shadow-sm flex flex-col" dir="rtl">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1.5 h-6 bg-[#10B981] rounded-full" />
        <h2 className="text-[16px] font-black text-[#0F172A]">إعدادات المخزون والتسعير</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {/* المستودع والرف */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            المستودع <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
            <option>المستودع الرئيسي</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            موقع التخزين (الرف) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            defaultValue="B-ING-70"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 text-center uppercase"
            dir="ltr"
          />
        </div>

        {/* الكمية والحد الأدنى */}
        <div className="relative col-span-2">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            الكمية المتوفرة (Available Qty) <span className="text-red-500">*</span>
          </label>
          <div className="relative flex items-center">
             <input
               type="text"
               defaultValue="120"
               className="w-full h-11 pl-4 pr-14 rounded-xl border border-slate-200 bg-white focus:border-[#0057FF] outline-none text-[14px] font-black text-[#0F172A] text-left"
               dir="ltr"
             />
             <span className="absolute right-4 text-[11px] font-bold text-slate-400">قطعة</span>
          </div>
          {/* 🟢 توضيح تشغيلي استراتيجي للتاجر */}
          <p className="flex items-center gap-1 text-[9px] font-bold text-slate-400 mt-1.5">
            <AlertCircle className="w-3 h-3 text-orange-500" /> لا تشمل الكميات المحجوزة للطلبات قيد التجهيز.
          </p>
        </div>

        <div className="relative col-span-2">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            الحد الأدنى لتنبيه النواقص (Low Stock) <span className="text-red-500">*</span>
          </label>
           <div className="relative flex items-center">
             <input
               type="text"
               defaultValue="15"
               className="w-full h-11 pl-4 pr-14 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[14px] font-black text-[#D97706] text-left"
               dir="ltr"
             />
             <span className="absolute right-4 text-[11px] font-bold text-slate-400">قطعة</span>
          </div>
        </div>

        {/* الأسعار (تم تحويلها للريال اليمني) */}
        <div className="relative col-span-2 mt-2">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            سعر الشراء / التكلفة (سري) <span className="text-red-500">*</span>
          </label>
          <div className="relative flex items-center">
             <input
               type="text"
               defaultValue="15,000"
               className="w-full h-11 pl-4 pr-16 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[14px] font-black text-slate-600 text-left"
               dir="ltr"
             />
             <span className="absolute right-4 text-[11px] font-bold text-slate-400">ريال (YER)</span>
          </div>
        </div>
        <div className="relative col-span-2">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            سعر البيع الأساسي <span className="text-red-500">*</span>
          </label>
          <div className="relative flex items-center">
             <input
               type="text"
               defaultValue="18,000"
               className="w-full h-11 pl-4 pr-16 rounded-xl border border-[#0057FF] bg-white focus:ring-2 focus:ring-blue-500/20 outline-none text-[14px] font-black text-[#0F172A] text-left transition-all"
               dir="ltr"
             />
             <span className="absolute right-4 text-[11px] font-bold text-[#0057FF]">ريال (YER)</span>
          </div>
        </div>
      </div>

      {/* ملخص السعر النهائي (بالريال اليمني) */}
      <div className="bg-[#F8FAFC] rounded-xl p-4 mt-auto border border-slate-200/60">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11px] font-bold text-slate-500">نسبة الضريبة المضافة (15%):</span>
          <span className="text-[12px] font-black text-red-500" dir="ltr">+2,700 ريال</span>
        </div>
        <div className="flex justify-between items-center mb-3 pb-3 border-b border-slate-200">
          <span className="text-[11px] font-bold text-slate-500">صافي ربح الصنف المتوقع:</span>
          <span className="text-[12px] font-black text-[#059669]" dir="ltr">+3,000 ريال</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[11px] font-extrabold text-[#0F172A]">السعر النهائي (شامل الضريبة):</span>
          <span className="text-[16px] font-black text-[#0057FF]" dir="ltr">20,700 ريال</span>
        </div>
      </div>
    </div>
  );
};