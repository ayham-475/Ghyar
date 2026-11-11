'use client';

import React from 'react';
import { ChevronDown } from 'lucide-react';

export const BasicInfoSection = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex-1 shadow-sm" dir="rtl">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1.5 h-6 bg-[#0057FF] rounded-full" />
        <h2 className="text-[16px] font-black text-[#0F172A]">معلومات الصنف الأساسية</h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* اسم الصنف */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            اسم الصنف (عربي) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            defaultValue="بلاطات فرامل أمامي"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700"
          />
        </div>
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            الاسم التجاري (إنجليزي)
          </label>
          <input
            type="text"
            defaultValue="Front Brake Pads"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700"
            dir="ltr"
          />
        </div>

        {/* أرقام القطعة */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            رقم القطعة المصنعي (OEM) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            defaultValue="04465-02220"
            className="w-full h-11 px-4 rounded-xl border border-blue-400 bg-white focus:border-[#0057FF] outline-none text-[13px] font-black text-[#0057FF]"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            كود الصنف الداخلي (SKU) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            defaultValue="BP-001"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700"
            dir="ltr"
          />
        </div>

        {/* التصنيف والعلامة التجارية */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            التصنيف الرئيسي <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
            <option>أنظمة الفرامل</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            العلامة التجارية (الماركة) <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
            <option>تويوتا (Toyota)</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>

        {/* حالة القطعة والضمان */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            حالة وجودة القطعة <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-[#059669] outline-none focus:border-[#0057FF] cursor-pointer">
            <option>جديد - أصلي وكالة</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            مدة الضمان والوزن
          </label>
          <select className="w-full h-11 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
            <option>ضمان 6 أشهر • 2.5 كجم</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>
      </div>

      {/* الوصف */}
      <div className="mt-4">
        <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2 sr-only">
          الوصف
        </label>
        <textarea
          defaultValue="الوصف: بلاطات فرامل أمامية مصنوعة من مواد عالية الجودة لتضمن أداء ممتاز وعمر أطول."
          className="w-full h-24 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12px] font-bold text-slate-500 resize-none"
        ></textarea>
      </div>
    </div>
  );
};