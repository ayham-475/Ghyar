import React, { useState } from 'react';
import { Check, UploadCloud, Landmark, FileText, Loader2, Wallet } from 'lucide-react';

interface StepProps {
  onComplete: () => void;
  onPrev: () => void;
}

export const StepFourDocuments = ({ onComplete, onPrev }: StepProps) => {
  const [businessType, setBusinessType] = useState('مؤسسة فردية');
  const [agreed, setAgreed] = useState(false);
  
  // حالة لمحاكاة رفع صورة الهوية لزيادة التفاعلية
  const [idUploadStatus, setIdUploadStatus] = useState<'idle' | 'uploading' | 'success'>('idle');

  // دالة وهمية لمحاكاة عملية الرفع
  const handleIdUpload = () => {
    setIdUploadStatus('uploading');
    setTimeout(() => {
      setIdUploadStatus('success');
    }, 1500);
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-6">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">الوثائق والحسابات البنكية</h1>
        <p className="text-[13px] font-bold text-slate-500">توثيق الكيان التجاري وإعداد حساب تحويل الأرباح (Payouts)</p>
      </div>

      <div className="space-y-6">
        
        {/* البيانات البنكية لتحويل الأرباح */}
        <div className="bg-[#F8FAFC] border border-blue-100 rounded-xl p-4 shadow-sm">
           <div className="flex items-center gap-2 mb-4">
              <Landmark className="w-5 h-5 text-[#0057FF]" />
              <h3 className="text-[13px] font-black text-[#0F172A]">البيانات البنكية لتحويل الأرباح بانتظام</h3>
           </div>
           <div className="flex gap-4">
              <div className="flex-1">
                 <label className="block text-[11px] font-bold text-slate-500 mb-1.5">اسم البنك / المحفظة <span className="text-red-500">*</span></label>
                 <div className="relative">
                   <select className="w-full h-[46px] px-10 bg-white border border-slate-200 rounded-lg text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer focus:border-[#0057FF] transition-colors">
                      <option>بنك الكريمي الإسلامي</option>
                      <option>بنك التضامن</option>
                      <option>محفظة جوالي</option>
                   </select>
                   <Wallet className="absolute right-3 top-3.5 w-4 h-4 text-slate-400" />
                 </div>
              </div>
              <div className="flex-[2]">
                 <label className="block text-[11px] font-bold text-slate-500 mb-1.5">رقم الحساب أو الآيبان (IBAN) <span className="text-red-500">*</span></label>
                 <input type="text" placeholder="أدخل رقم الحساب هنا..." className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-lg text-[14px] font-black text-[#0F172A] outline-none text-left tracking-widest focus:border-[#0057FF] transition-colors" dir="ltr" />
              </div>
           </div>
           <p className="text-[10px] font-bold text-[#0057FF] mt-2 flex items-center gap-1">
             <Check className="w-3 h-3" /> سيتم تحويل الأرباح المتاحة لهذا الحساب تلقائياً.
           </p>
        </div>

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
                    isActive ? 'border-[#0057FF] text-[#0057FF] bg-blue-50/50 shadow-sm' : 'border-slate-200 text-slate-600 bg-white hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={`text-[12px] font-black`}>{type}</span>
                  {isActive && <Check className="w-4 h-4" strokeWidth={3} />}
                </button>
              );
            })}
          </div>
        </div>

        {/* أرقام السجلات والتواريخ */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">رقم السجل التجاري <span className="text-red-500">*</span></label>
            <input type="text" defaultValue="2100458920" className="w-full h-[46px] px-4 bg-[#F8FAFC] border border-slate-200 focus:bg-white rounded-xl text-[14px] font-black text-[#0F172A] outline-none text-left tracking-wide focus:border-[#0057FF] transition-colors" dir="ltr" />
          </div>
          <div>
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">تاريخ انتهاء السجل <span className="text-red-500">*</span></label>
            <input type="date" className="w-full h-[46px] px-4 bg-[#F8FAFC] border border-slate-200 focus:bg-white rounded-xl text-[13px] font-black text-[#0F172A] outline-none cursor-pointer focus:border-[#0057FF] transition-colors" />
          </div>
          <div className="col-span-2">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">الرقم الضريبي TIN <span className="text-slate-400 font-bold">(مطلوب للفوترة)</span></label>
            <input type="text" defaultValue="300124567800003" className="w-full h-[46px] px-4 bg-[#F8FAFC] border border-slate-200 focus:bg-white rounded-xl text-[14px] font-black text-[#0F172A] outline-none text-left tracking-wide focus:border-[#0057FF] transition-colors" dir="ltr" />
          </div>
        </div>

        <div className="h-px w-full bg-slate-200 my-4"></div>

        {/* المرفقات والوثائق */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">المرفقات والوثائق الثبوتية (PDF, JPG, PNG) <span className="text-red-500">*</span></label>
          
          <div className="space-y-3">
            {/* تفاعل الهوية الوطنية */}
            <div className={`border-[2px] border-dashed rounded-xl p-4 flex items-center justify-between transition-colors ${
              idUploadStatus === 'success' ? 'border-emerald-400 bg-emerald-50/30' : 'border-[#0057FF] bg-blue-50/30'
            }`}>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  idUploadStatus === 'success' ? 'bg-emerald-100' : 'bg-blue-100'
                }`}>
                  {idUploadStatus === 'success' ? (
                    <Check className="w-5 h-5 text-emerald-600" strokeWidth={3} />
                  ) : (
                    <UploadCloud className="w-5 h-5 text-[#0057FF]" />
                  )}
                </div>
                <div>
                  <h4 className="text-[13px] font-black text-[#0F172A]">صورة الهوية الوطنية للمالك (إلزامي)</h4>
                  {idUploadStatus === 'success' ? (
                    <p className="text-[11px] font-bold text-emerald-600 mt-0.5">تم إرفاق الملف: (2.1 MB) ID_Card_Front.jpg</p>
                  ) : (
                    <p className="text-[11px] font-bold text-slate-500 mt-0.5">لمطابقة اسم المالك مع البيانات البنكية</p>
                  )}
                </div>
              </div>
              
              {idUploadStatus === 'idle' && (
                <button onClick={handleIdUpload} className="px-5 py-2 bg-[#0057FF] text-white rounded-lg text-[11px] font-black hover:bg-blue-700 transition-colors shadow-sm active:scale-95">
                  رفع الوثيقة
                </button>
              )}
              {idUploadStatus === 'uploading' && (
                <div className="flex items-center gap-2 text-[#0057FF] px-4">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span className="text-[11px] font-bold">جاري الرفع...</span>
                </div>
              )}
              {idUploadStatus === 'success' && (
                <button onClick={() => setIdUploadStatus('idle')} className="px-4 py-2 bg-white border border-emerald-200 text-emerald-700 rounded-lg text-[11px] font-black hover:bg-emerald-50 transition-colors">
                  تغيير
                </button>
              )}
            </div>

            {/* السجل التجاري (تم الإرفاق مسبقاً) */}
            <div className="border-[2px] border-dashed border-emerald-400 bg-emerald-50/30 rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center">
                  <Check className="w-5 h-5 text-emerald-600" strokeWidth={3} />
                </div>
                <div>
                  <h4 className="text-[13px] font-black text-[#0F172A]">نسخة السجل التجاري الساري (إلزامي)</h4>
                  <p className="text-[11px] font-bold text-emerald-600 mt-0.5">تم إرفاق الملف: (1.4 MB) CR_Document.pdf</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-white border border-emerald-200 text-emerald-700 rounded-lg text-[11px] font-black hover:bg-emerald-50 transition-colors">
                تغيير الملف
              </button>
            </div>
          </div>
        </div>

        {/* الإقرار والموافقة */}
        <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4 flex items-center gap-3 mt-4">
          <label className="relative flex items-center justify-center cursor-pointer shrink-0">
            <input 
              type="checkbox" 
              checked={agreed} 
              onChange={() => setAgreed(!agreed)} 
              className="peer sr-only" 
            />
            <div className={`w-5 h-5 rounded border ${agreed ? 'bg-[#0057FF] border-[#0057FF] shadow-sm' : 'bg-white border-slate-300'} flex items-center justify-center transition-colors`}>
              {agreed && <Check className="w-3.5 h-3.5 text-white" strokeWidth={4} />}
            </div>
          </label>
          <p className="text-[12px] font-bold text-[#0F172A] leading-relaxed">
            أقر بصحة الوثائق المرفقة، وبأن الحساب البنكي يعود لملكية المنشأة، وأوافق على <a href="#" className="text-[#0057FF] font-black hover:underline">اتفاقية البائعين وشروط الاستخدام</a>.
          </p>
        </div>

      </div>

      {/* أزرار التنقل وإنهاء التسجيل */}
      <div className="flex gap-3 mt-8">
        <button 
          onClick={onComplete}
          disabled={!agreed || idUploadStatus !== 'success'} // تم ربط التفعيل بالموافقة ورفع الهوية معاً
          className="flex-[2] bg-[#0057FF] hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98] flex items-center justify-center gap-2"
        >
          إرسال الوثائق واعتماد الحساب
          <Check className="w-5 h-5" strokeWidth={3} />
        </button>
        <button onClick={onPrev} className="flex-1 bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] h-[54px] rounded-xl text-[15px] font-black transition-colors">
          السابق
        </button>
      </div>
    </div>
  );
};