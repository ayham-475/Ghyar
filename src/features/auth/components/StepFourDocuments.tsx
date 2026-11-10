import React, { useState } from 'react';
import { Check, UploadCloud, FileText, CheckCircle2 } from 'lucide-react';

interface StepProps {
  onComplete: () => void;
  onPrev: () => void;
}

export const StepFourDocuments = ({ onComplete, onPrev }: StepProps) => {
  const [businessType, setBusinessType] = useState('مؤسسة فردية');
  const [agreed, setAgreed] = useState(true);

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 text-right" dir="rtl">
      <div className="text-center mb-8">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">البيانات القانونية ورفع الوثائق</h1>
        <p className="text-[13px] font-bold text-slate-500">الخطوة الأخيرة لتوثيق المتجر قانونياً واعتماد حسابك للبيع في المنصة</p>
      </div>

      <div className="space-y-6">
        
        {/* نوع الكيان التجاري */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">نوع الكيان التجاري <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-3 gap-3">
            {['مؤسسة فردية', 'شركة تضامنية / LLC', 'ترخيص / عمل حر'].map((type) => {
              const isActive = businessType === type;
              return (
                <button 
                  key={type}
                  type="button"
                  onClick={() => setBusinessType(type)}
                  className={`relative p-3 rounded-xl border-[2px] cursor-pointer transition-all flex items-center justify-center gap-2 ${
                    isActive ? 'border-[#0057FF] text-[#0057FF] bg-blue-50/50' : 'border-slate-200 text-slate-600 bg-white hover:border-slate-300'
                  }`}
                >
                  <span className={`text-[12px] font-black`}>{type}</span>
                  {isActive && <Check className="w-4 h-4" strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* أرقام السجلات */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">رقم السجل التجاري <span className="text-red-500">*</span></label>
            <input type="text" defaultValue="2100458920" className="w-full h-[50px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[14px] font-black text-[#0F172A] outline-none text-left tracking-wide" dir="ltr" />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">الرقم الضريبي <span className="text-slate-400 font-bold">(اختياري)</span></label>
            <input type="text" defaultValue="300124567800003" className="w-full h-[50px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[14px] font-black text-[#0F172A] outline-none text-left tracking-wide" dir="ltr" />
          </div>
        </div>

        {/* المرفقات والوثائق */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">المرفقات والوثائق الثبوتية (PDF أو صورة واضحة) <span className="text-red-500">*</span></label>
          
          <div className="space-y-3">
            {/* حالة الإرفاق الناجح (السجل التجاري) */}
            <div className="border-[2px] border-dashed border-emerald-400 bg-emerald-50/30 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Check className="w-5 h-5 text-emerald-600" strokeWidth={3} />
                </div>
                <div>
                  <h4 className="text-[13px] font-black text-[#0F172A]">نسخة السجل التجاري الساري (إلزامي)</h4>
                  <p className="text-[11px] font-bold text-emerald-600 mt-0.5">تم إرفاق الملف: (1.4 MB) CR_Document_2026.pdf</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-white border border-emerald-200 text-emerald-700 rounded-lg text-[11px] font-black hover:bg-emerald-50 transition-colors">
                تغيير الملف
              </button>
            </div>

            {/* حالة مطلوب الرفع (الهوية) */}
            <div className="border-[2px] border-dashed border-[#0057FF] bg-blue-50/30 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                  <UploadCloud className="w-5 h-5 text-[#0057FF]" />
                </div>
                <div>
                  <h4 className="text-[13px] font-black text-[#0F172A]">صورة الهوية الوطنية للمالك أو المفوض (إلزامي)</h4>
                  <p className="text-[11px] font-bold text-slate-500 mt-0.5">لمطابقة اسم مالك المتجر مع السجل التجاري (JPG, PNG, PDF)</p>
                </div>
              </div>
              <button className="px-5 py-2 bg-[#0057FF] text-white rounded-lg text-[11px] font-black hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20">
                رفع الوثيقة
              </button>
            </div>

            {/* حالة الخياري (شهادة التسجيل) */}
            <div className="border-[2px] border-dashed border-slate-200 bg-[#F8FAFC] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center border border-slate-200">
                  <UploadCloud className="w-5 h-5 text-slate-400" />
                </div>
                <div>
                  <h4 className="text-[13px] font-black text-[#0F172A]">شهادة التسجيل الضريبي / رخصة مزاولة المهنة (اختياري)</h4>
                  <p className="text-[11px] font-bold text-slate-400 mt-0.5">يدعم الفواتير الضريبية الموحدة لطلبات الورش والشركات</p>
                </div>
              </div>
              <button className="px-5 py-2 bg-white border border-slate-200 text-slate-600 rounded-lg text-[11px] font-black hover:bg-slate-50 transition-colors">
                إرفاق ملف
              </button>
            </div>
          </div>
        </div>

        {/* الإقرار والموافقة */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex items-center gap-3">
          <label className="relative flex items-center justify-center cursor-pointer">
            <input 
              type="checkbox" 
              checked={agreed} 
              onChange={() => setAgreed(!agreed)} 
              className="peer sr-only" 
            />
            <div className={`w-5 h-5 rounded border ${agreed ? 'bg-[#0057FF] border-[#0057FF]' : 'bg-white border-slate-300'} flex items-center justify-center transition-colors`}>
              {agreed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />}
            </div>
          </label>
          <p className="text-[12px] font-bold text-[#0F172A]">
            أقر بصحة الوثائق المرفقة ومطابقتها للسجل التجاري الرسمي والموافقة على <a href="#" className="text-[#0057FF] font-black hover:underline">اتفاقية البائعين</a>.
          </p>
        </div>

      </div>

      {/* أزرار التنقل */}
      <div className="flex gap-3 mt-8">
        <button 
          onClick={onComplete}
          disabled={!agreed} 
          className="flex-[2] bg-[#0057FF] hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          إرسال الوثائق وإكمال التسجيل
          <Check className="w-5 h-5" strokeWidth={3} />
        </button>
        <button onClick={onPrev} className="flex-1 bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] h-[54px] rounded-xl text-[15px] font-black transition-colors">
          السابق
        </button>
      </div>
    </div>
  );
};