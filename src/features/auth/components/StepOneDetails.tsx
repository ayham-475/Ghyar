import React, { useState } from 'react';
import { User, Mail, Info, Store, Wrench, CarFront, ArrowLeft } from 'lucide-react';

interface StepProps {
  onNext: (role: string) => void;
  onPrev: () => void;
}

export const StepOneDetails = ({ onNext, onPrev }: StepProps) => {
  // حالة تحديد نوع الحساب (العميل هو الافتراضي لتسريع تسجيل الأفراد)
  const [accountType, setAccountType] = useState<'customer' | 'store' | 'workshop'>('customer');

  // تحديد نصوص واجهة المستخدم ديناميكياً بناءً على نوع الحساب
  const isBusiness = accountType === 'store' || accountType === 'workshop';
  const buttonText = isBusiness ? 'التالي: بيانات المنشأة' : 'إنشاء حسابي الآن';
  const subtitleText = isBusiness 
    ? 'أدخل بياناتك الشخصية كمالك أو مفوض للبدء في تأسيس حساب منشأتك' 
    : 'أنشئ حسابك الآن للبدء في تسوق قطع الغيار لسيارتك';

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">إنشاء حساب جديد</h1>
        <p className="text-[13px] font-bold text-slate-500">{subtitleText}</p>
      </div>

      <div className="space-y-6">
        
        {/* التوجيه الذكي: تحديد نوع الحساب (نقطة الفرز المركزية) */}
        <div>
          <label className="block text-[13px] font-extrabold text-[#0F172A] mb-3">ما هو نوع الحساب الذي ترغب بإنشائه؟ <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-3 gap-3">
            
            {/* خيار العميل الفرد */}
            <div 
              onClick={() => setAccountType('customer')}
              className={`relative p-3 rounded-xl border-[2px] cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                accountType === 'customer' ? 'border-[#0057FF] bg-blue-50/50 shadow-[0_0_0_4px_rgba(0,87,255,0.1)]' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <CarFront className={`w-6 h-6 ${accountType === 'customer' ? 'text-[#0057FF]' : 'text-slate-400'}`} />
              <div className="text-center">
                <h3 className={`text-[12px] font-black ${accountType === 'customer' ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>عميل / فرد</h3>
                <p className={`text-[9px] font-bold mt-1 ${accountType === 'customer' ? 'text-[#0057FF]/70' : 'text-slate-400'}`}>شراء قطع لسيارتي</p>
              </div>
            </div>

            {/* خيار التاجر */}
            <div 
              onClick={() => setAccountType('store')}
              className={`relative p-3 rounded-xl border-[2px] cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                accountType === 'store' ? 'border-[#0057FF] bg-blue-50/50 shadow-[0_0_0_4px_rgba(0,87,255,0.1)]' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <Store className={`w-6 h-6 ${accountType === 'store' ? 'text-[#0057FF]' : 'text-slate-400'}`} />
              <div className="text-center">
                <h3 className={`text-[12px] font-black ${accountType === 'store' ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>متجر / مورد</h3>
                <p className={`text-[9px] font-bold mt-1 ${accountType === 'store' ? 'text-[#0057FF]/70' : 'text-slate-400'}`}>بيع قطع الغيار</p>
              </div>
            </div>

            {/* خيار الورشة */}
            <div 
              onClick={() => setAccountType('workshop')}
              className={`relative p-3 rounded-xl border-[2px] cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                accountType === 'workshop' ? 'border-[#0057FF] bg-blue-50/50 shadow-[0_0_0_4px_rgba(0,87,255,0.1)]' : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <Wrench className={`w-6 h-6 ${accountType === 'workshop' ? 'text-[#0057FF]' : 'text-slate-400'}`} />
              <div className="text-center">
                <h3 className={`text-[12px] font-black ${accountType === 'workshop' ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>مركز صيانة / ورشة</h3>
                <p className={`text-[9px] font-bold mt-1 ${accountType === 'workshop' ? 'text-[#0057FF]/70' : 'text-slate-400'}`}>مشتري جملة (B2B)</p>
              </div>
            </div>

          </div>
        </div>

        <div className="h-px w-full bg-slate-200 my-4"></div>

        {/* حقول البيانات الأساسية (المشتركة للجميع) */}
        <div className="space-y-5">
          {/* الاسم الرباعي */}
          <div>
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
              {isBusiness ? 'الاسم الرباعي (للمالك أو المفوض)' : 'الاسم الكامل'} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input 
                type="text" 
                placeholder="أدخل اسمك الكامل..."
                className="w-full h-[54px] px-4 bg-[#F8FAFC] border border-slate-200 focus:border-[#0057FF] focus:bg-white rounded-xl text-[14px] font-black text-[#0F172A] outline-none transition-colors"
              />
              <User className="absolute left-4 top-4 w-5 h-5 text-slate-400" strokeWidth={2} />
            </div>
          </div>

          {/* البريد الإلكتروني */}
          <div>
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
              البريد الإلكتروني {isBusiness && <span className="text-slate-400 font-bold">(مطلوب للفوترة الضريبية)</span>} <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input 
                type="email" 
                placeholder="example@ghyar.ye"
                className="w-full h-[54px] px-4 bg-[#F8FAFC] border border-slate-200 focus:border-[#0057FF] focus:bg-white rounded-xl text-[14px] font-black text-[#0F172A] outline-none text-left transition-colors"
                dir="ltr"
              />
              <Mail className="absolute left-4 top-4 w-5 h-5 text-slate-400" strokeWidth={2} />
            </div>
          </div>

          {/* رقم الجوال */}
          <div>
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">رقم الجوال (لتلقي رمز التحقق OTP) <span className="text-red-500">*</span></label>
            <div className="relative flex items-center bg-[#F8FAFC] border border-slate-200 focus-within:border-[#0057FF] focus-within:bg-white rounded-xl overflow-hidden h-[54px] transition-colors">
              <input 
                type="text" 
                placeholder="7XX XXX XXX"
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
            <div className="flex-1 relative">
              <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2 text-left">كلمة المرور <span className="text-red-500">*</span></label>
              <input type="password" placeholder="••••••••" className="w-full h-[54px] px-4 bg-[#F8FAFC] border border-slate-200 focus:border-[#0057FF] focus:bg-white rounded-xl text-[20px] font-black text-[#0F172A] outline-none text-center tracking-widest transition-colors" />
            </div>
            <div className="flex-1 relative">
              <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2 text-left">تأكيد المرور <span className="text-red-500">*</span></label>
              <input type="password" placeholder="••••••••" className="w-full h-[54px] px-4 bg-[#F8FAFC] border border-slate-200 focus:border-[#0057FF] focus:bg-white rounded-xl text-[20px] font-black text-[#0F172A] outline-none text-center tracking-widest transition-colors" />
            </div>
          </div>

          {/* تنبيه الأمان (يظهر للشركات فقط) */}
          {isBusiness && (
            <div className="bg-[#EFF6FF] border border-blue-100 rounded-xl p-4 flex items-start gap-3 mt-2 animate-in fade-in duration-300">
              <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center shrink-0 mt-0.5">
                 <Info className="w-4 h-4 text-[#0057FF]" />
              </div>
              <div>
                <p className="text-[12px] font-black text-[#0F172A] mb-0.5">توثيق الحسابات التجارية (KYB Security)</p>
                <p className="text-[11px] font-bold text-[#0057FF]">سيُطلب منك إرفاق الهوية الوطنية والسجل التجاري في الخطوة الأخيرة لتفعيل حسابك كـ ({accountType === 'store' ? 'مورد' : 'مشتري أعمال'}).</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* أزرار التنقل الذكية */}
      <div className="flex gap-3 mt-8">
        <button 
          onClick={() => onNext(accountType)} 
          className="flex-[2] bg-[#0057FF] hover:bg-blue-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          {buttonText}
          {!isBusiness ? <User className="w-5 h-5" /> : <ArrowLeft className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};