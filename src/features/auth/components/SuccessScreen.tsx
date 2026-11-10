import React from 'react';
import { Check, FileCheck, ShieldCheck, PlayCircle } from 'lucide-react';
import Link from 'next/link';

export const SuccessScreen = () => {
  return (
    <div className="animate-in zoom-in-95 fade-in duration-500 flex flex-col items-center justify-center text-center py-6 px-4" dir="rtl">
      
      {/* الشعار والأيقونة العلوية */}
      <div className="mb-6 flex flex-col items-center">
        {/* الشعار مصغر */}
        <div className="flex items-center gap-2 mb-8 opacity-80">
          <div className="w-8 h-8 rounded-full border border-blue-500/30 flex items-center justify-center bg-blue-50">
             <div className="w-4 h-2 bg-yellow-500 rounded-t-full"></div>
          </div>
          <span className="text-[20px] font-black text-[#0F172A]">غِـيَـار</span>
        </div>

        {/* دائرة النجاح */}
        <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center relative mb-4">
          <div className="absolute inset-0 bg-[#0057FF] opacity-10 rounded-full animate-ping"></div>
          <div className="w-14 h-14 bg-[#0057FF] rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30 relative z-10">
            <Check className="w-7 h-7 text-white" strokeWidth={3} />
          </div>
        </div>
      </div>

      {/* النصوص الرئيسية */}
      <h1 className="text-[26px] font-black text-[#0F172A] mb-2">تم إرسال طلبك بنجاح</h1>
      <p className="text-[16px] font-black text-[#0057FF] mb-4">شكراً محمد عبد الله صالح</p>
      <p className="text-[13px] font-bold text-slate-500 max-w-[320px] leading-relaxed mb-8">
        تم استلام طلب إنشاء حسابك كتاجر، وسيتم مراجعته من قبل فريقنا خلال 24-48 ساعة عمل.
      </p>

      {/* بطاقة رقم الطلب */}
      <div className="w-full max-w-[360px] bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 mb-8 shadow-sm">
        <p className="text-[12px] font-bold text-slate-500 mb-1">رقم الطلب</p>
        <p className="text-[24px] font-black text-[#0F172A] mb-5 tracking-wider" dir="ltr">#TRD-20250831</p>
        <Link href="/seller/dashboard" className="w-full bg-[#0057FF] hover:bg-blue-700 text-white h-[48px] rounded-xl text-[14px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center">
          متابعة حالة الطلب
        </Link>
      </div>

      {/* الخطوات القادمة (التايم لاين المصغر) */}
      <div className="w-full max-w-[400px]">
        <p className="text-[13px] font-black text-[#0F172A] mb-4">ما الذي يليه؟</p>
        
        <div className="flex justify-between items-center bg-white border border-slate-200 rounded-2xl p-5 relative shadow-sm">
          {/* الخط المنقط الخلفي */}
          <div className="absolute top-[34px] left-10 right-10 h-[2px] border-t-[2px] border-dashed border-slate-200 z-0"></div>
          
          <div className="relative z-10 flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center">
              <FileCheck className="w-5 h-5 text-[#0057FF]" />
            </div>
            <span className="text-[11px] font-black text-[#0F172A]">مراجعة الوثائق</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2 opacity-50">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-slate-400" />
            </div>
            <span className="text-[11px] font-bold text-slate-500">تفعيل الحساب</span>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-2 opacity-50">
            <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center">
              <PlayCircle className="w-5 h-5 text-slate-400" />
            </div>
            <span className="text-[11px] font-bold text-slate-500">بدء استخدام المنصة</span>
          </div>
        </div>
      </div>

      {/* الشعار السفلي */}
      <p className="mt-8 text-[14px] font-black text-[#D97706]">معاً لنجاح أعمالك</p>

    </div>
  );
};