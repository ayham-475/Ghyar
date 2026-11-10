import React from 'react';
import { User, Info } from 'lucide-react';
import Image from 'next/image';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
}

export const StepOneDetails = ({ onNext, onPrev }: StepProps) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">تفاصيل التسجيل وبيانات المالك</h1>
        <p className="text-[13px] font-bold text-slate-500">أدخل البيانات الشخصية للمالك أو المدير المفوض لإدارة حساب المتجر</p>
      </div>

      <div className="space-y-5">
        
        {/* الاسم الرباعي */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">الاسم الرباعي (كما في الهوية الرسمية) <span className="text-red-500">*</span></label>
          <div className="relative">
            <input 
              type="text" 
              defaultValue="محمد عبد الله صالح الحميري"
              className="w-full h-[54px] px-4 bg-white border-[2px] border-[#0057FF] rounded-xl text-[14px] font-black text-[#0F172A] outline-none shadow-[0_0_0_4px_rgba(0,87,255,0.1)]"
            />
            <User className="absolute left-4 top-4 w-5 h-5 text-[#0057FF]" strokeWidth={2.5} />
          </div>
        </div>

        {/* رقم الهوية */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">رقم الهوية الوطنية للمالك <span className="text-red-500">*</span></label>
          <div className="relative flex items-center bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden h-[54px]">
            <input 
              type="text" 
              defaultValue="01010084921"
              className="flex-1 bg-transparent px-4 text-[14px] font-black text-[#0F172A] outline-none text-left"
              dir="ltr"
            />
            <div className="px-4 border-r border-slate-200 bg-blue-50 h-full flex items-center ml-2 rounded-l-xl">
               <span className="text-[12px] font-black text-[#0057FF]">هوية وطنية</span>
            </div>
          </div>
        </div>

        {/* رقم الجوال */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">رقم الجوال (لتلقي رمز التحقق OTP) <span className="text-red-500">*</span></label>
          <div className="relative flex items-center bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden h-[54px]">
            <input 
              type="text" 
              defaultValue="771 987 654"
              className="flex-1 bg-transparent px-4 text-[15px] font-black text-[#0F172A] outline-none text-left"
              dir="ltr"
            />
            <div className="px-4 border-r border-slate-200 bg-slate-100 h-full flex items-center gap-2 ml-2 rounded-l-xl" dir="ltr">
               <span className="text-[14px] font-black text-[#0F172A]">+967</span>
               <div className="w-5 h-3.5 bg-white border border-slate-300 rounded-sm relative overflow-hidden flex flex-col">
                  <div className="w-full h-1/3 bg-red-600"></div>
                  <div className="w-full h-1/3 bg-white"></div>
                  <div className="w-full h-1/3 bg-black"></div>
               </div>
            </div>
          </div>
        </div>

        {/* كلمات المرور */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2 text-left">كلمة المرور <span className="text-red-500">*</span></label>
            <input type="password" defaultValue="12345678" className="w-full h-[54px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[20px] font-black text-[#0F172A] outline-none text-center tracking-widest" />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2 text-left">تأكيد كلمة المرور <span className="text-red-500">*</span></label>
            <input type="password" defaultValue="12345678" className="w-full h-[54px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[20px] font-black text-[#0F172A] outline-none text-center tracking-widest" />
          </div>
        </div>

        {/* تنبيه الأمان */}
        <div className="bg-[#EFF6FF] border border-blue-100 rounded-xl p-4 flex items-start gap-3 mt-2">
          <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
             <Info className="w-4 h-4 text-[#0057FF]" />
          </div>
          <div>
            <p className="text-[12px] font-black text-[#0F172A] mb-0.5">حماية حساب التاجر (KYB Security)</p>
            <p className="text-[11px] font-bold text-[#0057FF]">يجب أن يطابق الاسم الرباعي ورقم الهوية بيانات السجل التجاري في الخطوة الأخيرة.</p>
          </div>
        </div>

      </div>

      {/* أزرار التنقل */}
      <div className="flex gap-3 mt-8">
        <button onClick={onNext} className="flex-[2] bg-[#0057FF] hover:bg-blue-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98]">
          التالي: معلومات المتجر
        </button>
        <button className="flex-1 bg-[#F1F5F9] text-slate-400 h-[54px] rounded-xl text-[15px] font-black cursor-not-allowed">
          السابق
        </button>
      </div>
    </div>
  );
};