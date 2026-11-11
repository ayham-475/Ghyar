'use client';

import React, { useState } from 'react';
import { X, Search, ChevronDown } from 'lucide-react';
import { QuoteRequest } from '../types';

interface CreateQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  request: QuoteRequest;
}

export const CreateQuoteModal = ({ isOpen, onClose, request }: CreateQuoteModalProps) => {
  const [price, setPrice] = useState('120.00');
  
  if (!isOpen) return null;

  return (
    <>
      {/* إعتام الخلفية (Backdrop) */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 transition-opacity animate-in fade-in duration-200" 
        onClick={onClose}
      />
      
      {/* النافذة المنبثقة (Modal Content) */}
      <div 
        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[600px] bg-white rounded-[24px] z-50 shadow-2xl animate-in zoom-in-95 duration-200 flex flex-col overflow-hidden"
        dir="rtl"
      >
        {/* ترويسة المودال */}
        <div className="p-6 border-b border-slate-100 flex justify-between items-start relative">
           <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center hover:bg-slate-200 text-slate-500 transition-colors absolute top-6 left-6 z-10">
             <X className="w-4 h-4" />
           </button>
           <div className="w-full text-center">
             <h2 className="text-[18px] font-black text-[#0F172A] tracking-tight" dir="ltr">
               تقديم عرض سعر للطلب {request.id}
             </h2>
             <p className="text-[12px] font-bold text-slate-500 mt-1" dir="ltr">
               السيارة: {request.vehicleMakeModelYear}
             </p>
           </div>
        </div>

        {/* محتوى المودال */}
        <div className="p-6 space-y-6 overflow-y-auto no-scrollbar max-h-[70vh]">
          
          {/* 1. اختيار القطعة المطابقة */}
          <div>
            <h3 className="text-[13px] font-black text-[#0F172A] mb-3">1. اختيار القطعة المطابقة من مخزونك</h3>
            <div className="relative mb-3">
              <input
                type="text"
                defaultValue="صدام أمامي هيونداي"
                className="w-full h-11 pr-4 pl-10 rounded-xl border border-blue-400 bg-white outline-none text-[13px] font-bold text-[#0F172A]"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
            </div>
            
            {/* بطاقة القطعة المحددة من المخزون */}
            <div className="border border-blue-200 bg-blue-50/30 rounded-xl p-3 flex justify-between items-center relative overflow-hidden">
               <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0057FF]"></div>
               <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-[10px] font-black">محدد للبيع</span>
               
               <div className="flex items-center gap-4">
                 <div className="text-left">
                   <p className="text-[14px] font-black text-[#0057FF]">صدام أمامي هيونداي النترا (أصلي وكالة)</p>
                   <p className="text-[10px] font-extrabold text-slate-500 mt-1" dir="ltr">SKU: FR-BUMP-21 | OEM: 86511-AA000</p>
                 </div>
                 <div className="w-12 h-12 bg-slate-200 rounded-full border border-slate-300 shrink-0"></div>
               </div>
            </div>
          </div>

          {/* 2. تخصيص شروط العرض */}
          <div>
            <h3 className="text-[13px] font-black text-[#0F172A] mb-3 text-left">2. تخصيص شروط العرض</h3>
            <div className="grid grid-cols-2 gap-4 mb-4">
               {/* الضمان الممنوح */}
               <div className="relative text-left">
                 <label className="block text-[11px] font-bold text-slate-500 mb-2">الضمان الممنوح <span className="text-red-500">*</span></label>
                 <select className="w-full h-11 appearance-none bg-white border border-slate-200 rounded-xl px-4 text-[13px] font-black text-[#0F172A] outline-none text-left cursor-pointer">
                   <option>3 أشهر (استبدال)</option>
                 </select>
                 <ChevronDown className="w-4 h-4 text-slate-400 absolute left-3 top-8 pointer-events-none" />
               </div>
               
               {/* سعر القطعة */}
               <div className="relative text-left">
                 <label className="block text-[11px] font-bold text-slate-500 mb-2">سعر القطعة (بالدولار) <span className="text-red-500">*</span></label>
                 <div className="relative flex items-center">
                    <div className="absolute left-4 border-r border-slate-200 pr-3 text-[11px] font-black text-slate-400">USD</div>
                    <input
                      type="text"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full h-11 pl-16 pr-4 rounded-xl border border-slate-300 bg-white outline-none text-[15px] font-black text-[#0F172A] text-right"
                      dir="ltr"
                    />
                 </div>
               </div>
            </div>

            {/* ملاحظات للعميل */}
            <div className="text-left">
              <label className="block text-[11px] font-bold text-slate-500 mb-2">ملاحظات فنية للعميل (اختياري)</label>
              <textarea
                defaultValue="الصدام أصلي ويأتي بفتحات حساسات كما طلبت، وهو جاهز للرش والتركيب مباشرة."
                className="w-full h-20 p-4 rounded-xl border border-slate-200 bg-white outline-none text-[12.5px] font-bold text-[#0F172A] resize-none"
              />
            </div>
          </div>

          {/* ملخص التسعير النهائي */}
          <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-5 flex justify-between items-center text-left">
             <div>
               <p className="text-[12px] font-black text-[#0F172A] mb-3">ملخص التسعير النهائي المعروض للعميل</p>
               <div className="flex justify-between items-center text-[12px] mb-1.5 gap-12">
                 <span className="font-bold text-slate-500">سعر القطعة:</span>
                 <span className="font-black text-[#0F172A]">${price}</span>
               </div>
               <div className="flex justify-between items-center text-[12px] gap-12">
                 <span className="font-bold text-slate-500">ضريبة القيمة المضافة (15%):</span>
                 <span className="font-black text-red-500">+$18.00</span>
               </div>
             </div>
             <div className="text-right border-r border-slate-200/60 pr-6 border-dashed">
               <p className="text-[13px] font-black text-[#0F172A] mb-1">الإجمالي المطلوب من العميل</p>
               <p className="text-[24px] font-black text-[#0057FF]" dir="ltr">$138.00</p>
             </div>
          </div>

        </div>

        {/* أزرار الإجراء السفلية */}
        <div className="p-6 border-t border-slate-100 flex gap-3 bg-white">
           <button 
             onClick={onClose}
             className="flex-1 bg-slate-50 hover:bg-slate-100 text-slate-600 border border-slate-200 py-3.5 rounded-xl text-[14px] font-black transition-colors"
           >
             إلغاء
           </button>
           <button 
             className="flex-[2] bg-[#0057FF] hover:bg-blue-700 text-white py-3.5 rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.99]"
             onClick={() => {
               alert('تم إرسال العرض بنجاح!');
               onClose();
             }}
           >
             تأكيد وإرسال العرض للعميل
           </button>
        </div>
      </div>
    </>
  );
};