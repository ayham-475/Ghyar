'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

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
            موقع التخزين (رقم الرف) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            defaultValue="B-ING-70"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 text-center"
            dir="ltr"
          />
        </div>

        {/* الكمية والحد الأدنى */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            الكمية المتوفرة (المخزون) <span className="text-red-500">*</span>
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
        </div>
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            الحد الأدنى لتنبيه النواقص <span className="text-red-500">*</span>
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

        {/* الأسعار */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            سعر الشراء (التكلفة) <span className="text-red-500">*</span>
          </label>
          <div className="relative flex items-center">
             <input
               type="text"
               defaultValue="50.00"
               className="w-full h-11 pl-4 pr-16 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[14px] font-black text-slate-600 text-left"
               dir="ltr"
             />
             <span className="absolute right-4 text-[11px] font-bold text-slate-400">USD ($)</span>
          </div>
        </div>
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            سعر البيع الأساسي <span className="text-red-500">*</span>
          </label>
          <div className="relative flex items-center">
             <input
               type="text"
               defaultValue="60.00"
               className="w-full h-11 pl-4 pr-16 rounded-xl border border-[#0057FF] bg-white focus:border-blue-600 outline-none text-[14px] font-black text-[#0F172A] text-left shadow-[0_0_0_2px_rgba(0,87,255,0.1)]"
               dir="ltr"
             />
             <span className="absolute right-4 text-[11px] font-bold text-[#0057FF]">USD ($)</span>
          </div>
        </div>
      </div>

      {/* ملخص السعر النهائي */}
      <div className="bg-[#F8FAFC] rounded-xl p-4 mt-auto border border-slate-200/60">
        <div className="flex justify-between items-center mb-2">
          <span className="text-[11px] font-bold text-slate-500">نسبة الضريبة المضافة (15%):</span>
          <span className="text-[12px] font-black text-red-500" dir="ltr">+$9.00</span>
        </div>
        <div className="flex justify-between items-center mb-3 pb-3 border-b border-slate-200">
          <span className="text-[11px] font-bold text-slate-500">صافي ربح الصنف المتوقع:</span>
          <span className="text-[12px] font-black text-[#059669]" dir="ltr">+$10.00 (20%)</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-[12px] font-extrabold text-[#0F172A]">السعر النهائي المعروض للعميل (شامل الضريبة):</span>
          <span className="text-[18px] font-black text-[#0057FF]" dir="ltr">$69.00</span>
        </div>
      </div>
    </div>
  );
};