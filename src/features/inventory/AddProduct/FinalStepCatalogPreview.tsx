'use client';

import React, { useState } from 'react';
import { Search, ChevronDown, CheckCircle2, UploadCloud, Printer, Check } from 'lucide-react';
import Image from 'next/image'; // لاستخدام الصور لاحقاً

// بيانات الكتالوج الوهمية المطابقة للصورة
const CATALOG_ITEMS = [
  { id: 'CAT-BRK-02', name: 'طقم فحمات سيراميك', selected: false },
  { id: 'CAT-BRK-01', name: 'بلاطات وهوبات أمامي', selected: true },
  { id: 'CAT-BRK-04', name: 'سلندر فرامل رئيسي', selected: false },
  { id: 'CAT-BRK-03', name: 'كليبر فرامل كامل', selected: false },
  { id: 'CAT-BRK-06', name: 'حساس تآكل الفرامل', selected: false },
  { id: 'CAT-BRK-05', name: 'هوب فرامل خلفي', selected: false },
];

interface FinalStepProps {
  onSubmit: () => void;
}

export const FinalStepCatalogPreview = ({ onSubmit }: FinalStepProps) => {
  const [selectedCatalogId, setSelectedCatalogId] = useState<string>('CAT-BRK-01');

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* ----------------- النصف الأيمن: مكتبة الكتالوج ----------------- */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-col">
        <h2 className="text-[17px] font-black text-[#0F172A] text-center mb-6">
          اختر صورة من مكتبة الكتالوج
        </h2>

        {/* فلاتر الكتالوج */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="relative">
             <select className="w-full h-11 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 text-[12px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
               <option>الفئة: قطع الفرامل</option>
             </select>
             <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
          </div>
          <div className="relative">
             <select className="w-full h-11 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl px-4 text-[12px] font-bold text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer">
               <option>الماركة: جميع الماركات</option>
             </select>
             <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
          </div>
        </div>

        {/* حقل البحث */}
        <div className="relative mb-6">
          <input
            type="text"
            placeholder="ابحث برقم القطعة أو الاسم في الكتالوج..."
            className="w-full h-11 pr-11 pl-4 rounded-xl border border-slate-200 bg-white focus:border-[#0057FF] outline-none text-[13px] font-bold text-slate-700 shadow-sm transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-4 top-3.5" />
        </div>

        {/* شبكة الصور */}
        <div className="grid grid-cols-2 gap-4 mb-6 flex-1 overflow-y-auto no-scrollbar pr-1">
          {CATALOG_ITEMS.map((item) => {
            const isSelected = selectedCatalogId === item.id;
            return (
              <div 
                key={item.id}
                onClick={() => setSelectedCatalogId(item.id)}
                className={`relative flex flex-col items-center justify-center p-4 rounded-2xl border-[2px] cursor-pointer transition-all ${
                  isSelected 
                    ? 'border-[#0057FF] bg-blue-50/30 shadow-sm' 
                    : 'border-slate-200 hover:border-blue-200 bg-white'
                }`}
              >
                {/* علامة التحديد */}
                {isSelected && (
                  <div className="absolute top-3 right-3 w-5 h-5 bg-[#0057FF] rounded-full flex items-center justify-center">
                    <CheckCircle2 className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                
                {/* محاكاة الصورة */}
                <div className="w-20 h-20 mb-3 bg-slate-100 rounded-xl flex items-center justify-center relative overflow-hidden">
                   {/* هنا رسمة مبسطة لتمثيل الصورة كما في التصميم */}
                   <div className="w-12 h-12 rounded-full border-[4px] border-slate-600 relative bg-slate-50">
                     <div className="w-3 h-3 bg-slate-400 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                     {isSelected && <div className="absolute top-1 -left-1 w-3 h-6 bg-orange-500 rounded-l-md"></div>}
                   </div>
                </div>

                <div className="text-center">
                  <p className={`text-[12px] font-black mb-1 ${isSelected ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>
                    {item.name}
                  </p>
                  <p className={`text-[10px] font-bold ${isSelected ? 'text-[#0057FF]/70' : 'text-slate-400'}`} dir="ltr">
                    {isSelected ? `(محدد) ${item.id}` : item.id}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* زر رفع صورة إضافية */}
        <button type="button" className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border-[2px] border-[#0057FF] text-[#0057FF] bg-white hover:bg-blue-50 text-[13px] font-black transition-colors shadow-sm">
           <UploadCloud className="w-4 h-4" strokeWidth={2.5} />
           + تحميل صور إضافية من جهازك
        </button>
      </div>

      {/* ----------------- النصف الأيسر: المعاينة النهائية والاعتماد ----------------- */}
      <div className="flex flex-col gap-6">
        
        {/* قسم المعاينة */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
           <h2 className="text-[17px] font-black text-[#0F172A] text-center mb-6">معاينة الصنف قبل الاعتماد</h2>
           
           {/* الترويسة والصورة */}
           <div className="flex gap-4 mb-6">
              <div className="w-[140px] h-[140px] bg-[#EAEFF5] rounded-2xl flex flex-col items-center justify-center shrink-0 border border-slate-200">
                  {/* محاكاة الصورة */}
                 <div className="w-16 h-16 rounded-full border-[5px] border-slate-700 relative bg-slate-50 shadow-md">
                   <div className="w-4 h-4 bg-slate-800 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                   <div className="absolute top-2 -left-2 w-4 h-8 bg-red-600 rounded-l-md shadow-sm"></div>
                 </div>
                 <div className="w-16 h-2 bg-slate-300 rounded-[50%] mt-3 opacity-50 blur-[2px]"></div>
              </div>
              <div className="flex-1">
                 <h3 className="text-[20px] font-black text-[#0F172A] mb-3">بلاطات فرامل أمامي</h3>
                 <div className="grid grid-cols-[auto_1fr] gap-x-2 gap-y-1.5 text-[12px]">
                   <span className="text-slate-500 font-bold">العلامة التجارية:</span>
                   <span className="font-black text-[#0F172A]">تويوتا (أصلي)</span>
                   
                   <span className="text-slate-500 font-bold">التصنيف:</span>
                   <span className="font-black text-[#0F172A]">قطع فرامل</span>
                   
                   <span className="text-slate-500 font-bold">نوع المركبة والموديل:</span>
                   <span className="font-black text-[#0F172A]">سيارة ركاب - جميع الموديلات</span>
                 </div>
                 <div className="mt-4 flex items-end gap-3">
                   <span className="text-[22px] font-black text-red-600">$69.00</span>
                   <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[11px] font-black mb-1">متوفر</span>
                   <span className="text-[12px] font-black text-slate-600 mb-1">متاح 120 قطعة</span>
                 </div>
                 <p className="text-[11px] font-bold text-slate-400 mt-1">الضريبة المضافة: <span className="text-red-500">15.00% (شامل)</span></p>
              </div>
           </div>

           {/* شبكة التفاصيل */}
           <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200">
                <p className="text-[11px] font-bold text-[#0057FF] mb-1.5 text-center">الوصف المختصر والرمز</p>
                <p className="text-[11px] font-black text-[#0F172A] text-center mb-1">بلاطات فرامل أمامي عالية الأداء</p>
                <p className="text-[10px] font-bold text-slate-500 text-center" dir="ltr">OEM: 04465-02220 | BP-001</p>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200">
                <p className="text-[11px] font-bold text-[#0057FF] mb-1.5 text-center">الوصف التفصيلي</p>
                <p className="text-[10px] font-black text-[#0F172A] text-center leading-relaxed">مصنوعة من مواد عالية الجودة لتضمن أداء ممتاز وعمر أطول دون ضجيج.</p>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200">
                <p className="text-[11px] font-bold text-[#0057FF] mb-2 text-center">تفاصيل التسعير</p>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="font-bold text-slate-500">سعر الشراء:</span>
                  <span className="font-black text-[#0F172A]">$50.00</span>
                </div>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="font-bold text-slate-500">سعر البيع:</span>
                  <span className="font-black text-[#0F172A]">$60.00</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-slate-500">السعر بعد الضريبة:</span>
                  <span className="font-black text-emerald-600">$69.00</span>
                </div>
              </div>
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-slate-200">
                <p className="text-[11px] font-bold text-[#0057FF] mb-2 text-center">معلومات إضافية وتخزينية</p>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="font-bold text-slate-500">البلد المصنعة:</span>
                  <span className="font-black text-[#0F172A]">اليابان</span>
                </div>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="font-bold text-slate-500">الوزن:</span>
                  <span className="font-black text-[#0F172A]" dir="ltr">2.5 kg</span>
                </div>
                <div className="flex justify-between items-center text-[11px]">
                  <span className="font-bold text-slate-500">موقع الرف بالمستودع:</span>
                  <span className="font-black text-emerald-600" dir="ltr">B-ING-70</span>
                </div>
              </div>
           </div>

           {/* ملصق الباركود */}
           <div className="bg-[#FFFDF5] border-[2px] border-dashed border-[#F59E0B] rounded-xl p-4 flex gap-4 items-center">
              <div className="bg-white border border-slate-200 p-2 rounded-lg shrink-0 w-[140px] text-center">
                 <p className="text-[8px] font-black text-[#0F172A] mb-1 leading-tight">غيار - بلاطات فرامل أمامي</p>
                 <div className="flex justify-between items-center h-8 mb-1 px-1">
                   {/* محاكاة باركود */}
                   <div className="w-1.5 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-2 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-1.5 h-full bg-black"></div><div className="w-3 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-2 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-2 h-full bg-black"></div>
                 </div>
                 <p className="text-[9px] font-black tracking-widest text-[#0F172A]" dir="ltr">BP-001-B70</p>
              </div>
              <div>
                <p className="text-[12px] font-black text-[#D97706] mb-1">معاينة ملصق الرف والباركود (جاهز للطباعة الحرارية)</p>
                <p className="text-[11px] font-bold text-slate-600 mb-2 leading-tight">يُلصق على الصنف لتسهيل الجرد السريع والتحضير في المستودع.</p>
                <p className="text-[10px] font-black text-[#0F172A]" dir="ltr">SKU: BP-001 | LOC: B-ING-70 | OEM: 04465-02220</p>
              </div>
           </div>

        </div>

        {/* أزرار الإجراءات */}
        <div className="flex gap-3">
           <button type="button" className="flex-1 flex items-center justify-center gap-2 bg-[#0057FF] hover:bg-blue-700 text-white h-[54px] rounded-xl text-[14px] font-black transition-colors shadow-sm cursor-pointer">
             <Printer className="w-5 h-5" />
             طباعة الملصق
           </button>
           <button type="button" onClick={onSubmit} className="flex-[2] flex items-center justify-center gap-2 bg-[#059669] hover:bg-emerald-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-sm shadow-emerald-500/20 cursor-pointer">
             اعتماد وحفظ الصنف
             <Check className="w-5 h-5 stroke-[3]" />
           </button>
        </div>

      </div>

    </div>
  );
};