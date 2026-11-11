'use client';

import React from 'react';
import { User, CarFront, Package, Image as ImageIcon, Clock, ArrowRight, Copy } from 'lucide-react';
import { QuoteRequest } from '../types';

interface QuoteRequestDetailsProps {
  request: QuoteRequest | null;
  onOpenPricingModal: () => void;
}

export const QuoteRequestDetails = ({ request, onOpenPricingModal }: QuoteRequestDetailsProps) => {
  if (!request) {
    return (
      <div className="flex-1 flex items-center justify-center text-slate-400 font-bold">
        الرجاء اختيار طلب من القائمة لعرض تفاصيله
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden flex flex-col h-full animate-in fade-in duration-300" dir="rtl">
      
      {/* الترويسة العلوية */}
      <div className="p-6 border-b border-slate-100 relative">
        <div className="flex justify-between items-start mb-6">
           <div className="flex items-center gap-3">
             <button className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 transition-colors">
               <ArrowRight className="w-4 h-4 text-slate-600" />
             </button>
             <h2 className="text-[20px] font-black text-[#0F172A] tracking-tight" dir="ltr">
               تفاصيل طلب التسعير {request.id}
             </h2>
           </div>
           <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-50 border border-orange-200 text-orange-600 rounded-lg text-[11px] font-black">
             <Clock className="w-3.5 h-3.5" />
             {request.timeLeft}
           </div>
        </div>

        <div className="flex items-center gap-4 text-[13px] font-black text-[#0F172A]">
           <div className="flex items-center gap-1.5">
             <User className="w-4 h-4 text-slate-400" />
             العميل: {request.customerName}
           </div>
           <span className="text-slate-300">|</span>
           <span className="text-slate-500 font-bold">{request.region}</span>
           
           <div className="absolute left-6 bottom-6 px-3 py-1 bg-red-50 text-red-600 rounded text-[11px] font-black">
             جديد وبانتظار تسعيرك
           </div>
        </div>
      </div>

      <div className="p-6 overflow-y-auto no-scrollbar space-y-5 flex-1">
        
        {/* 1. بيانات السيارة */}
        <div className="border border-slate-200 rounded-xl p-5 relative bg-[#F8FAFC]/50">
          <div className="absolute top-0 right-5 -translate-y-1/2 bg-white px-2 flex items-center gap-1.5 text-[12px] font-black text-[#0F172A]">
            <CarFront className="w-4 h-4" /> بيانات السيارة المطابقة للطلب
          </div>
          <div className="grid grid-cols-3 gap-4 text-center mt-2">
            <div>
              <p className="text-[11px] font-bold text-slate-500 mb-1">الماركة والموديل وسنة الصنع</p>
              <p className="text-[13px] font-black text-[#0F172A]" dir="ltr">{request.vehicleMakeModelYear}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-500 mb-1">المحرك (Engine)</p>
              <p className="text-[13px] font-black text-[#0F172A]" dir="ltr">{request.engine}</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-slate-500 mb-1">رقم الهيكل (VIN)</p>
              <p className="text-[14px] font-black text-[#0057FF] flex items-center justify-center gap-1" dir="ltr">
                {request.vinNumber} <Copy className="w-3 h-3 text-slate-400 cursor-pointer hover:text-blue-500" />
              </p>
            </div>
          </div>
        </div>

        {/* 2. تفاصيل القطعة المطلوبة */}
        <div className="border border-slate-200 rounded-xl p-5 relative bg-white">
          <div className="absolute top-0 right-5 -translate-y-1/2 bg-white px-2 flex items-center gap-1.5 text-[12px] font-black text-[#0F172A]">
            <Package className="w-4 h-4" /> تفاصيل القطعة المطلوبة
          </div>
          <div className="mt-2 text-center space-y-2">
             <h3 className="text-[18px] font-black text-[#0057FF]">{request.requestedPartName}</h3>
             <p className="text-[12.5px] font-bold text-slate-600">
               الحالة المطلوبة من العميل: <span className="font-black text-[#0F172A]">{request.partCondition}</span>
             </p>
             <p className="text-[12px] font-bold text-slate-500 bg-slate-50 p-2 rounded-lg inline-block">
               وصف العميل وملاحظاته: "{request.customerNotes}"
             </p>
          </div>
        </div>

        {/* 3. الصور المرفقة */}
        <div className="border border-slate-200 rounded-xl p-5 relative bg-white">
          <div className="absolute top-0 right-5 -translate-y-1/2 bg-white px-2 flex items-center gap-1.5 text-[12px] font-black text-[#0F172A]">
            <ImageIcon className="w-4 h-4" /> الصور المرفقة من العميل
          </div>
          <div className="grid grid-cols-2 gap-4 mt-2">
            {/* صورة 1 */}
            <div className="aspect-[4/3] bg-[#F1F5F9] rounded-xl border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer">
              <span className="text-[12px] font-black text-slate-400 mb-8 z-10 relative">صورة القطعة المكسورة</span>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-[#0057FF] text-[10px] font-black px-4 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-sm whitespace-nowrap">
                عرض الصورة وتكبيرها
              </div>
            </div>
            {/* صورة 2 */}
            <div className="aspect-[4/3] bg-[#F1F5F9] rounded-xl border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden group cursor-pointer">
              <span className="text-[12px] font-black text-slate-400 mb-8 z-10 relative">صورة استمارة السيارة</span>
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white text-[#0057FF] text-[10px] font-black px-4 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity z-10 shadow-sm whitespace-nowrap">
                عرض الصورة وتكبيرها
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* منطقة الإجراء (الزر الأزرق السفلي) */}
      <div className="p-6 border-t border-slate-100 bg-blue-50/30">
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex flex-col items-center">
          <p className="text-[14px] font-black text-[#0057FF] mb-3">هل القطعة متوفرة لديك ويمكنك توفيرها؟</p>
          <button 
            onClick={onOpenPricingModal}
            className="w-full bg-[#0057FF] hover:bg-blue-700 text-white py-3.5 rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.99]"
          >
            تسعير القطعة
          </button>
        </div>
      </div>
    </div>
  );
};