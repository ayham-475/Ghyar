'use client';

import React from 'react';
import { ChevronDown, Plus } from 'lucide-react';
import Image from 'next/image';

export const CompatibilityImagesSection = () => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 mt-4 shadow-sm" dir="rtl">
      <div className="flex items-center gap-2 mb-6">
        <div className="w-1.5 h-6 bg-[#F59E0B] rounded-full" />
        <h2 className="text-[16px] font-black text-[#0F172A]">توافق المركبات ومرفقات الصنف</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8"
      >
      
        {/* القسم الأيسر: الصور المرفقة */}
        <div>
           <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">صور الصنف (اختر من الكتالوج أو ارفع صورة)</label>
           <div className="flex flex-wrap gap-3 p-4 border border-slate-200 border-dashed bg-[#F8FAFC] rounded-xl min-h-[120px] items-center">
              
              

              <div className="w-[88px] h-[88px] rounded-xl border border-slate-200 bg-white relative overflow-hidden flex items-center justify-center p-2 shadow-sm shrink-0">
                 {/* محاكاة للصورة الأولى كما في التصميم */}
                 <div className="w-full h-full rounded-full border-[3px] border-slate-400 relative">
                     <div className="w-2 h-2 rounded-full bg-slate-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                     <div className="absolute top-1 -left-1 w-2 h-2 bg-orange-500 rounded-full"></div>
                 </div>
              </div>
              
              <div className="w-[88px] h-[88px] rounded-xl border border-slate-200 bg-white relative overflow-hidden flex items-center justify-center p-2 shadow-sm opacity-60 shrink-0">
                 {/* محاكاة للصورة الثانية كما في التصميم */}
                 <div className="w-full h-full rounded-full border-[3px] border-slate-400 relative">
                     <div className="w-2 h-2 rounded-full bg-slate-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                     <div className="absolute top-1 -left-1 w-2 h-2 bg-orange-500 rounded-full"></div>
                 </div>
                 
              </div>
              

           </div>
        </div>  
        {/* القسم الأيمن: التوافق */}
        <div>
           <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="relative">
                <label className="block text-[11px] font-bold text-slate-500 mb-2">الموديل المتوافق</label>
                <select className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-lg px-3 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
                  <option>جميع الموديلات (كورولا/كامري)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2 top-8 pointer-events-none" />
              </div>
              
              <div className="relative">
                <label className="block text-[11px] font-bold text-slate-500 mb-2">نوع المركبة</label>
                <select className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-lg px-3 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
                  <option>سيارة ركاب (سيدان)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2 top-8 pointer-events-none" />
              </div>
              
              <div className="relative">
                <label className="block text-[11px] font-bold text-slate-500 mb-2">بلد الصنع (المنشأ)</label>
                <select className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-lg px-3 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
                  <option>اليابان (Japan)</option>
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2 top-8 pointer-events-none" />
              </div>
           </div>

           <div className="flex items-center justify-between bg-[#F8FAFC] border border-slate-200 rounded-xl p-3">
              <div className="flex items-center gap-2">
                 <span className="text-[12px] font-bold text-slate-500">سنوات الصنع المتوافقة:</span>
                 <span className="px-2 py-1 bg-blue-100 text-[#0057FF] rounded text-[11px] font-black" dir="ltr">2018 - 2023</span>
                 <span className="px-2 py-1 bg-blue-100 text-[#0057FF] rounded text-[11px] font-black" dir="ltr">محرك 1.8 / 2.0</span>
              </div>
              <button type="button" className="text-[11px] font-black text-[#0057FF] hover:underline cursor-pointer">
                + إضافة توافق آخر
              </button>
           </div>
        </div>

      </div>
    </div>
  );
};