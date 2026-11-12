'use client';


import React from 'react';
import Link from 'next/link';
import { useLogin } from '../../../features/auth/hooks/useLogin.ts' 

export default function LoginPage() {
  const { formData, handleChange, executeLogin, loading, error, success } = useLogin();

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-[450px] bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-8 border border-slate-100">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black text-[#0F172A] mb-1"></h1>
          <h2 className="text-xl font-bold text-[#1E293B] mt-2">تسجيل الدخول</h2>
          <p className="text-sm font-semibold text-slate-500 mt-2">
            أدخل بيانات حسابك المسجل للمتابعة
          </p>
        </div>

        <form className="space-y-5" onSubmit={executeLogin} dir="rtl">
          
          {/* التغذية الراجعة: رسالة الخطأ */}
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl border border-red-100 text-sm font-semibold text-right transition-all animate-pulse">
              ⚠️ {error}
            </div>
          )}

          {/* التغذية الراجعة: رسالة النجاح */}
          {success && (
            <div className="bg-green-50 text-green-600 px-4 py-3 rounded-xl border border-green-100 text-sm font-bold text-right transition-all">
              ✅ تم تسجيل الدخول بنجاح! جاري التوجيه...
            </div>
          )}

          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">رقم الهاتف</label>
            <div className="flex bg-slate-50 border border-slate-200 rounded-xl focus-within:bg-white focus-within:border-[#0EA5E9] focus-within:ring-2 focus-within:ring-[#0EA5E9]/20 transition-all overflow-hidden h-14">
              <div className="flex items-center gap-2 justify-center px-4 bg-slate-100 border-r border-slate-200 text-slate-600 font-bold text-sm" dir="ltr">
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
                className="w-full h-full px-4 bg-transparent outline-none text-right font-black tracking-wider text-lg disabled:opacity-50 disabled:bg-slate-50"
                dir="ltr"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                disabled={loading || success}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">كلمة المرور</label>
            <input
              type="password"
              placeholder="••••••"
              className="w-full h-14 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-center tracking-[0.3em] font-black text-xl transition-all disabled:opacity-50"
              dir="ltr"
              value={formData.password}
              onChange={(e) => handleChange('password', e.target.value)}
              disabled={loading || success}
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
              <input 
                type="checkbox" 
                id="remember" 
                className="w-5 h-5 rounded border-slate-300 text-[#051C2C] focus:ring-[#051C2C] cursor-pointer" 
                defaultChecked 
                disabled={loading || success}
              />
            </div>
          </div>
          
          <button
            type="submit"
            disabled={loading || success}
            className={`w-full h-14 mt-4 rounded-xl text-white font-black text-lg transition-colors shadow-lg 
              ${loading || success ? 'bg-[#334155] cursor-not-allowed opacity-80' : 'bg-[#051C2C] hover:bg-[#0A2E46] shadow-[#051C2C]/20'}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                جاري التحقق...
              </span>
            ) : (
              'تسجيل الدخول'
            )}
          </button>
        </form>

        <div className="mt-6">
           <button
            type="button"
            disabled={loading || success}
            className="w-full h-12 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] text-[#059669] disabled:opacity-50 disabled:cursor-not-allowed font-extrabold text-sm transition-colors flex items-center justify-center gap-2"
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