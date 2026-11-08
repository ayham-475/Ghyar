'use client';

import React from 'react';
import Link from 'next/link';
import { LaptopMinimalCheck } from 'lucide-react';

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[450px] bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
        
        {/* الترويسة والشعار */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#0F172A] mb-1">
            {/* غِـيَـار <image src="" alt="Logo" className="inline-block w-8 h-8 ml-2" /> */}
          </h1>
          <h2 className="text-xl font-bold text-[#1E293B] mt-2">تسجيل الدخول</h2>
          <p className="text-sm font-semibold text-slate-500 mt-2">
            أدخل بيانات حسابك المسجل للمتابعة
          </p>
        </div>

        {/* نموذج تسجيل الدخول */}
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          
          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">رقم الهاتف</label>
            <div className="flex bg-slate-50 border border-slate-200 rounded-xl focus-within:bg-white focus-within:border-[#0EA5E9] focus-within:ring-2 focus-within:ring-[#0EA5E9]/20 transition-all overflow-hidden h-14">
              <div className="flex items-center gap-2 justify-center px-4 bg-slate-100 border-r border-slate-200 text-slate-600 font-bold text-sm" dir="ltr">
                {/* علم اليمن مبسط */}
                <div className="flex flex-col w-5 h-3.5 rounded-sm overflow-hidden shadow-sm">
                  <div className="bg-red-600 flex-1"></div>
                  <div className="bg-white flex-1"></div>
                  <div className="bg-black flex-1"></div>
                </div>
                +967
              </div>
              <input
                type="tel"
                placeholder="770 123 456"
                className="w-full h-full px-4 bg-transparent outline-none text-right font-black tracking-wider text-lg"
                dir="ltr"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">كلمة المرور</label>
            <input
              type="password"
              placeholder="••••••"
              className="w-full h-14 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-center tracking-[0.3em] font-black text-xl transition-all"
              dir="ltr"
            />
          </div>

          <div className="flex items-center justify-between pt-2">
            <Link href="/forgot-password" className="text-sm font-bold text-[#F97316] hover:underline">
              نسيت كلمة المرور؟
            </Link>
            <div className="flex items-center gap-3">
              <label htmlFor="remember" className="text-sm font-semibold text-slate-600 cursor-pointer">
                تذكر بيانات الدخول
              </label>
              <input type="checkbox" id="remember" className="w-5 h-5 rounded border-slate-300 text-[#051C2C] focus:ring-[#051C2C] cursor-pointer" defaultChecked />
            </div>
          </div>
          <button
            type="submit"
            className="w-full h-14 mt-4 rounded-xl bg-[#051C2C] hover:bg-[#0A2E46] text-white font-black text-lg transition-colors shadow-lg shadow-[#051C2C]/20"
          >
            تسجيل الدخول
          </button>
        </form>

        {/* خيار الدخول السريع */}
        <div className="mt-6">
           <button
            type="button"
            className="w-full h-12 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[#059669] font-extrabold text-sm transition-colors flex items-center justify-center gap-2"
          >
            الدخول السريع عبر رمز واتساب (OTP)
          </button>
        </div>

        <div className="text-center mt-8">
          <p className="text-sm font-semibold text-slate-500">
            ليس لديك حساب؟ <Link href="/register" className="text-[#F97316] font-bold hover:underline">إنشاء حساب جديد</Link>
          </p>
        </div>

      </div>
    </div>
  );
}