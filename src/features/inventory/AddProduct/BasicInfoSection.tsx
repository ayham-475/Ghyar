'use client';

import React from 'react';
import { ChevronDown, Search, Database } from 'lucide-react';

export const BasicInfoSection = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 flex-1 shadow-sm" dir="rtl">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1.5 h-6 bg-[#0057FF] rounded-full" />
        <h2 className="text-[16px] font-black text-[#0F172A]">الكتالوج المركزي والبيانات الأساسية</h2>
      </div>

      {/* 🟢 الإضافة الاستراتيجية: البحث في الكتالوج الموحد (master_part_id) */}
      <div className="mb-6 bg-blue-50/50 border border-blue-100 p-4 rounded-xl">
        <label className="flex items-center gap-2 text-[12px] font-extrabold text-[#0057FF] mb-2">
          <Database className="w-4 h-4" /> البحث في الكتالوج الموحد (مستحسن)
        </label>
        <div className="relative">
          <input
            type="text"
            placeholder="أدخل رقم القطعة (OEM) أو اسمها لسحب البيانات آلياً..."
            className="w-full h-11 pr-11 pl-4 rounded-xl border border-blue-200 bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 shadow-sm transition-all"
          />
          <Search className="w-4 h-4 text-blue-500 absolute right-4 top-3.5" />
        </div>
        <p className="text-[10px] font-bold text-slate-500 mt-2">
          اختيار القطعة من الكتالوج يضمن دقة التوافق مع سيارات العملاء ويُعبئ الحقول أدناه تلقائياً.
        </p>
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
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 transition-colors"
          />
        </div>
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            الاسم التجاري (إنجليزي)
          </label>
          <input
            type="text"
            defaultValue="Front Brake Pads"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 transition-colors"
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
            className="w-full h-11 px-4 rounded-xl border border-[#0057FF] bg-white focus:ring-2 focus:ring-blue-500/20 outline-none text-[13px] font-black text-[#0057FF] transition-all"
            dir="ltr"
          />
        </div>
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            كود الصنف الداخلي للمتجر (SKU) <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            defaultValue="BP-001"
            className="w-full h-11 px-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 transition-colors"
            dir="ltr"
          />
        </div>

        {/* التصنيف والعلامة التجارية */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            التصنيف الرئيسي <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer transition-colors">
            <option>أنظمة الفرامل</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            العلامة التجارية (الماركة) <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer transition-colors">
            <option>تويوتا (Toyota)</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>

        {/* حالة القطعة والضمان */}
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            حالة وجودة القطعة <span className="text-red-500">*</span>
          </label>
          <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-[#059669] outline-none focus:border-[#0057FF] cursor-pointer transition-colors">
            <option>جديد - أصلي وكالة</option>
            <option>جديد - تجاري معتمد</option>
            <option>مستعمل - تشليح</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-9 pointer-events-none" />
        </div>
        <div className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
            مدة الضمان والوزن
          </label>
          <select className="w-full h-11 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 text-[13px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer transition-colors">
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
          className="w-full h-24 p-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12px] font-bold text-slate-500 resize-none transition-colors"
        ></textarea>
      </div>
    </div>
  );
};