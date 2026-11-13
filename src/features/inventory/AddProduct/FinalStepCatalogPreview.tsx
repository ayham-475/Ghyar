'use client';

import React from 'react';
import { Printer, Check, ScanLine } from 'lucide-react';

interface FinalStepProps {
  onSubmit: () => void;
}

export const FinalStepCatalogPreview = ({ onSubmit }: FinalStepProps) => {
  return (
    <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500" dir="rtl">
      
      {/* ----------------- النصف الأيمن: المعاينة النهائية ----------------- */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
         <h2 className="text-[17px] font-black text-[#0F172A] text-center mb-6 border-b border-slate-100 pb-4">
           المعاينة النهائية لبطاقة الصنف
         </h2>
         
         {/* الترويسة والصورة */}
         <div className="flex gap-4 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-100">
            <div className="w-[120px] h-[120px] bg-white rounded-2xl flex items-center justify-center shrink-0 border border-slate-200 shadow-sm">
               {/* محاكاة صورة الكتالوج المركزية */}
               <div className="w-16 h-16 rounded-full border-[5px] border-slate-700 relative bg-slate-50">
                 <div className="w-4 h-4 bg-slate-800 rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
                 <div className="absolute top-2 -left-2 w-4 h-8 bg-red-600 rounded-l-md shadow-sm"></div>
               </div>
            </div>
            <div className="flex-1">
               <h3 className="text-[18px] font-black text-[#0F172A] mb-3">بلاطات فرامل أمامي</h3>
               <div className="grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 text-[12px]">
                 <span className="text-slate-500 font-bold">العلامة التجارية:</span>
                 <span className="font-black text-[#0F172A]">تويوتا (أصلي)</span>
                 
                 <span className="text-slate-500 font-bold">التصنيف:</span>
                 <span className="font-black text-[#0F172A]">قطع فرامل</span>
                 
                 <span className="text-slate-500 font-bold">الموديلات المتوافقة:</span>
                 <span className="font-black text-[#0057FF]">سيارات ركاب (سيدان) - 2018/2023</span>
               </div>
               <div className="mt-4 flex items-end gap-3">
                 <span className="text-[20px] font-black text-red-600">20,700 ريال</span>
                 <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[11px] font-black mb-1">متوفر</span>
                 <span className="text-[12px] font-black text-slate-600 mb-1">الكمية: 120 قطعة</span>
               </div>
            </div>
         </div>

         {/* شبكة التفاصيل */}
         <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold text-[#0057FF] mb-1.5 text-center">الوصف المختصر والرمز</p>
              <p className="text-[11px] font-black text-[#0F172A] text-center mb-1">بلاطات فرامل أمامي عالية الأداء</p>
              <p className="text-[10px] font-bold text-slate-500 text-center" dir="ltr">OEM: 04465-02220</p>
            </div>
            <div className="bg-white rounded-xl p-3 border border-slate-200 shadow-sm">
              <p className="text-[11px] font-bold text-[#0057FF] mb-1.5 text-center">البيانات اللوجستية</p>
              <div className="flex justify-between items-center text-[11px] mb-1">
                <span className="font-bold text-slate-500">الوزن التقريبي:</span>
                <span className="font-black text-[#0F172A]" dir="ltr">2.5 kg</span>
              </div>
              <div className="flex justify-between items-center text-[11px]">
                <span className="font-bold text-slate-500">موقع الرف:</span>
                <span className="font-black text-emerald-600" dir="ltr">B-ING-70</span>
              </div>
            </div>
         </div>
      </div>

      {/* ----------------- النصف الأيسر: ملصق الباركود والإجراءات ----------------- */}
      <div className="lg:w-[400px] flex flex-col gap-6">
        
        {/* ملصق الباركود (جاهز للطباعة الحرارية) */}
        <div className="bg-slate-800 rounded-2xl p-6 shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-500 via-yellow-500 to-orange-500"></div>
           <ScanLine className="w-8 h-8 text-white/20 absolute right-4 top-4" />
           
           <h3 className="text-white text-[13px] font-black mb-4">معاينة ملصق التخزين (Barcode)</h3>
           
           <div className="bg-white p-3 rounded-lg w-full max-w-[220px] text-center shadow-lg transform rotate-1 hover:rotate-0 transition-transform">
              <p className="text-[10px] font-black text-[#0F172A] mb-1.5 leading-tight">غيار - بلاطات فرامل أمامي</p>
              <div className="flex justify-between items-center h-10 mb-1 px-2 border-y border-slate-100 py-1">
                {/* محاكاة باركود */}
                <div className="w-1.5 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-2.5 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-1.5 h-full bg-black"></div><div className="w-3 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-2 h-full bg-black"></div><div className="w-1 h-full bg-black"></div><div className="w-2 h-full bg-black"></div>
              </div>
              <p className="text-[11px] font-black tracking-widest text-[#0F172A] mt-1" dir="ltr">BP-001-B70</p>
              <p className="text-[8px] font-bold text-slate-500 mt-1" dir="ltr">OEM: 04465-02220</p>
           </div>
           
           <p className="text-[10px] font-bold text-slate-300 text-center mt-4 leading-relaxed">
             هذا الملصق يدمج رقم الـ SKU الداخلي مع موقع الرف (B-ING-70) لتسريع عمليات الجرد والتجهيز في المستودع.
           </p>
        </div>

        {/* أزرار الإجراءات النهائية */}
        <div className="flex flex-col gap-3 mt-auto">
           <button type="button" className="w-full flex items-center justify-center gap-2 bg-white border-2 border-[#0057FF] text-[#0057FF] hover:bg-blue-50 h-[54px] rounded-xl text-[14px] font-black transition-colors cursor-pointer">
             <Printer className="w-5 h-5" />
             طباعة الملصق الحراري
           </button>
           <button type="button" onClick={onSubmit} className="w-full flex items-center justify-center gap-2 bg-[#059669] hover:bg-emerald-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-sm shadow-emerald-500/20 cursor-pointer">
             اعتماد وإضافة الصنف للمخزون
             <Check className="w-5 h-5 stroke-[3]" />
           </button>
        </div>
      </div>

    </div>
  );
};