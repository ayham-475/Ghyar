'use client';

import React from 'react';
import Link from 'next/link';
import { Check, Circle, Loader2 } from 'lucide-react';
// استدعاء المنطق (تأكد من تعديل المسار حسب هيكلة مجلداتك)
import { useRegister } from '../../../../features/auth/hooks/useRegister'; 

export default function RegisterPage() {
  // جلب كل البيانات والدوال من الـ Hook
  const { formData, handleChange, executeRegister, loading, error, success } = useRegister();

  return (
    <div className="min-h-screen bg-[#F4F6F9] flex flex-col items-center justify-center p-6" dir="rtl">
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

        {/* اختيار نوع الحساب (مربوط بالـ formData مباشرة) */}
        <div className="flex gap-4 mb-6">
          <button
            type="button"
            disabled={loading || success}
            onClick={() => handleChange('user_type', 'customer')}
            className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-between transition-all ${
              formData.user_type === 'customer'
                ? 'border-[#10B981] bg-[#ECFDF5] text-[#065F46]'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300'
            } disabled:opacity-50`}
          >
            <span className="font-bold text-sm">أنا مشتري (عميل)</span>
            {formData.user_type === 'customer' ? (
              <Check className="w-5 h-5 text-[#10B981]" />
            ) : (
              <Circle className="w-5 h-5 text-slate-300" />
            )}
          </button>
          
          <button
            type="button"
            disabled={loading || success}
            onClick={() => handleChange('user_type', 'seller')}
            className={`flex-1 py-3 px-4 rounded-xl border-2 flex items-center justify-between transition-all ${
              formData.user_type === 'seller'
                ? 'border-[#0EA5E9] bg-[#F0F9FF] text-[#0369A1]'
                : 'border-slate-200 bg-slate-50 text-slate-500 hover:border-slate-300'
            } disabled:opacity-50`}
          >
            <span className="font-bold text-sm">أنا متجر / تشليح</span>
            {formData.user_type === 'seller' ? (
              <Check className="w-5 h-5 text-[#0EA5E9]" />
            ) : (
              <Circle className="w-5 h-5 text-slate-300" />
            )}
          </button>
        </div>

        {/* نموذج التسجيل المربوط بـ executeRegister */}
        <form className="space-y-4" onSubmit={executeRegister}>
          
          {/* التغذية الراجعة (Feedback) */}
          {error && (
            <div className="bg-red-50 text-red-600 px-4 py-3 rounded-xl border border-red-100 text-sm font-semibold transition-all animate-pulse">
              ⚠️ {error}
            </div>
          )}
          {success && (
            <div className="bg-green-50 text-green-600 px-4 py-3 rounded-xl border border-green-100 text-sm font-bold transition-all">
              ✅ تم إنشاء الحساب بنجاح! جاري تحويلك...
            </div>
          )}

          {/* حقل الاسم */}
          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">الاسم الكامل <span className="text-red-500">*</span></label>
            <input
              type="text"
              value={formData.full_name}
              onChange={(e) => handleChange('full_name', e.target.value)}
              disabled={loading || success}
              placeholder="محمد عبد الله الحميري"
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-right font-semibold transition-all disabled:opacity-50"
            />
          </div>

          {/* حقل رقم الهاتف */}
          <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">رقم الهاتف <span className="text-red-500">*</span></label>
            <div className="flex bg-slate-50 border border-slate-200 rounded-xl focus-within:bg-white focus-within:border-[#0EA5E9] focus-within:ring-2 focus-within:ring-[#0EA5E9]/20 transition-all overflow-hidden h-12">
               <div className="flex items-center justify-center px-4 bg-slate-100 border-l border-slate-200 text-slate-600 font-bold text-sm" dir="ltr">
                +967
              </div>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange('phone', e.target.value)}
                disabled={loading || success}
                placeholder="771 987 654"
                className="w-full h-full px-4 bg-transparent outline-none text-right font-bold tracking-wide disabled:opacity-50"
                dir="ltr"
              />
            </div>
          </div>

          {/* حقول كلمة المرور */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-[#334155] mb-2 text-right">كلمة المرور</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                disabled={loading || success}
                placeholder="••••••"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-center tracking-widest font-bold transition-all disabled:opacity-50"
                dir="ltr"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#334155] mb-2 text-right">تأكيد كلمة المرور</label>
              <input
                type="password"
                value={formData.password_confirmation}
                onChange={(e) => handleChange('password_confirmation', e.target.value)}
                disabled={loading || success}
                placeholder="••••••"
                className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-center tracking-widest font-bold transition-all disabled:opacity-50"
                dir="ltr"
              />
            </div>
          </div>

          {/* حقل المحافظة/المدينة */}
           <div>
            <label className="block text-sm font-bold text-[#334155] mb-2 text-right">المحافظة / المدينة</label>
            <select 
              value={formData.city}
              onChange={(e) => handleChange('city', e.target.value)}
              disabled={loading || success}
              className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0EA5E9] focus:ring-2 focus:ring-[#0EA5E9]/20 outline-none text-right font-semibold transition-all cursor-pointer disabled:opacity-50"
            >
              <option value="صنعاء (أمانة العاصمة)">صنعاء (أمانة العاصمة)</option>
              <option value="عدن">عدن</option>
              <option value="تعز">تعز</option>
              <option value="الحديدة">الحديدة</option>
              <option value="إب">إب</option>
            </select>
          </div>

          {/* الموافقة على الشروط */}
          <div className="flex items-center justify-start gap-3 pt-2">
            <input 
              type="checkbox" 
              id="terms" 
              checked={formData.terms_accepted}
              onChange={(e) => handleChange('terms_accepted', e.target.checked)}
              disabled={loading || success}
              className="w-5 h-5 rounded border-slate-300 text-[#051C2C] focus:ring-[#051C2C] cursor-pointer disabled:opacity-50" 
            />
            <label htmlFor="terms" className="text-sm font-semibold text-slate-600 cursor-pointer">
              أوافق على <Link href="/terms" className="text-[#0EA5E9] font-bold hover:underline">الشروط والأحكام</Link> وسياسة الضمان
            </label>
          </div>
          
          {/* زر التسجيل (تم إزالة تغليف الـ Link الخاطئ) */}
          <button
            type="submit"
            disabled={loading || success}
            className={`w-full h-14 mt-6 rounded-xl text-white font-black text-lg transition-all shadow-lg 
              ${loading || success ? 'bg-[#334155] cursor-not-allowed opacity-80' : 'bg-[#051C2C] hover:bg-[#0A2E46] shadow-[#051C2C]/20'}`}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <Loader2 className="w-5 h-5 animate-spin" />
                جاري المعالجة...
              </span>
            ) : (
              'إنشاء الحساب ومتابعة التحقق'
            )}
          </button>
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