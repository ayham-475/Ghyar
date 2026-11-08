'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Circle } from 'lucide-react';

export default function RegisterPage() {
  const [accountType, setAccountType] = useState<'customer' | 'vendor'>('customer');

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[500px] bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
        
        {/* الترويسة والشعار */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#0F172A] mb-1">
            غِـيَـار <span className="text-[#F59E0B] text-sm tracking-widest uppercase">AutoParts</span>
          </h1>
          <h2 className="text-xl font-bold text-[#1E293B] mt-2">إنشاء حساب جديد</h2>
          <p className="text-sm font-semibold text-slate-500 mt-2">
            أدخل بياناتك للانضمام لأكبر سوق قطع غيار في اليمن
          </p>
        </div>

        {/* اختيار نوع الحساب */}
        <div className="flex gap-4 mb-6">
          <button
            type="button"
            onClick={() => setAccountType('customer')}
            className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-between transition-all ${
              accountType === 'customer'
                ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300'
            }`}
          >
            <span className="font-bold text-sm">أنا مشتري (عميل)</span>
            {accountType === 'customer' ? (
              <Check className="w-5 h-5 text-[#10B981]" />
            ) : (
              <Circle className="w-5 h-5 text-slate-300" />
            )}
          </button>
          
          <button
            type="button"
            onClick={() => setAccountType('vendor')}
            className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-between transition-all ${
              accountType === 'vendor'
                ? 'border-[#0EA5E9] bg-[#F0F9FF] text-[#0369A1]'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300'
            }`}
          >
            <span className="font-bold text-sm">أنا متجر / تشليح</span>
            {accountType === 'vendor' ? (
              <Check className="w-5 h-5 text-[#0EA5E9]" />
            ) : (
              <Circle className="w-5 h-5 text-slate-300" />
            )}
          </button>
        </div>

        {/* نموذج التسجيل */}
        <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">الاسم الكامل <span className="text-red-500">*</span></label>
            <input
              type="text"
              placeholder="محمد عبد الله الحميري"
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-right font-semibold transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">رقم الهاتف <span className="text-red-500">*</span></label>
            <div className="flex bg-slate-50 border border-slate-200 rounded-xl focus-within:bg-white focus-within:border-[#0EA5E9] focus-within:ring-2 focus-within:ring-[#0EA5E9]/20 transition-all overflow-hidden h-12">
               <div className="flex items-center justify-center px-4 bg-slate-100 border-r border-slate-200 text-slate-600 font-bold text-sm" dir="ltr">
                +967
              </div>
              <input
                type="tel"
                placeholder="771 987 654"
                className="w-full h-full px-4 bg-transparent outline-none text-right font-bold tracking-wide"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-bold text-[#334155] mb-2 text-right">تأكيد كلمة المرور</label>
              <input
                type="password"
                placeholder="••••••"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-center tracking-widest font-bold transition-all"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#334155] mb-2 text-right">كلمة المرور</label>
              <input
                type="password"
                placeholder="••••••"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-center tracking-widest font-bold transition-all"
                dir="ltr"
              />
            </div>
          </div>

           <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">المحافظة / المدينة</label>
            <select className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-right font-semibold transition-all appearance-none cursor-pointer">
              <option>صنعاء (أمانة العاصمة)</option>
              <option>عدن</option>
              <option>تعز</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <label htmlFor="terms" className="text-sm font-semibold text-slate-600 cursor-pointer">
              أوافق على <Link href="/terms" className="text-[#0EA5E9] font-bold hover:underline">الشروط والأحكام</Link> وسياسة الضمان
            </label>
            <input type="checkbox" id="terms" className="w-5 h-5 rounded border-slate-300 text-[#051C2C] focus:ring-[#051C2C] cursor-pointer" />
          </div>
         <Link rel="stylesheet" href="/register/success" >
          <button
            type="submit"
            className="w-full h-14 mt-6 rounded-xl bg-[#051C2C] hover:bg-[#0A2E46] text-white font-black text-lg transition-colors shadow-lg shadow-[#051C2C]/20"
          >
            إنشاء الحساب ومتابعة التحقق
          </button>
          </Link>
        </form>

        <div className="text-center mt-6">
          <p className="text-sm font-semibold text-slate-500">
            لديك حساب بالفعل؟ <Link href="/login" className="text-[#F97316] font-bold hover:underline">تسجيل الدخول</Link>
          </p>
        </div>

      </div>
    </div>
  );
}