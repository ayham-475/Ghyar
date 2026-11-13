'use client';

import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Send, 
  Clock, 
  HeadphonesIcon, 
  CheckCircle2,
  ArrowLeft
} from 'lucide-react';

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  return (
    <section className="py-16 bg-white relative overflow-hidden" dir="rtl">
      {/* خلفية جمالية ناعمة جداً */}
      <div className="absolute top-0 inset-x-0 h-80 bg-gradient-to-b from-slate-50 to-white pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ترويسة القسم */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl mb-4 shadow-sm border border-blue-100">
            <HeadphonesIcon className="w-6 h-6" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-3">
            كيف يمكننا <span className="text-blue-600">مساعدتك؟</span>
          </h2>
          <p className="text-slate-500 text-sm max-w-lg mx-auto">
            فريقنا التقني والفني متواجد دائماً للرد على استفساراتك وتقديم الدعم اللازم لمتجرك أو ورشتك.
          </p>
        </div>

        {/* حاوية التواصل (تصميم مدمج وفاتح) */}
        <div className="bg-white rounded-[2rem] shadow-xl shadow-slate-200/50 overflow-hidden flex flex-col lg:flex-row border border-slate-100">
          
          {/* الجانب الأيسر: نموذج التواصل */}
          <div className="lg:w-3/5 p-6 sm:p-8">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-500 py-10">
                <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center mb-4 border border-emerald-100">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">تم استلام رسالتك بنجاح!</h3>
                <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
                  شكراً لتواصلك معنا. سيقوم فريقنا بالرد عليك في أقرب وقت ممكن.
                </p>
                <button 
                  onClick={() => setIsSubmitted(false)}
                  className="text-blue-600 text-sm font-bold hover:text-blue-700 flex items-center gap-1.5 bg-blue-50 px-4 py-2 rounded-xl transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="h-full flex flex-col">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <InputField label="الاسم الكامل" placeholder="محمد عبدالله" type="text" />
                  <InputField label="رقم الهاتف" placeholder="77X XXX XXX" type="tel" dir="ltr" />
                </div>

                <div className="mb-4">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">نوع الاستفسار</label>
                  <div className="relative">
                    <select className="w-full appearance-none bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all cursor-pointer">
                      <option>استفسار عن طلب / تتبع شحنة</option>
                      <option>طلب انضمام متجر جديد</option>
                      <option>مشكلة فنية في المنصة</option>
                      <option>أخرى</option>
                    </select>
                    <ArrowLeft className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3.5 -rotate-90 pointer-events-none" />
                  </div>
                </div>

                <div className="mb-6 flex-1">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">تفاصيل الرسالة</label>
                  <textarea 
                    rows={4}
                    placeholder="اكتب رسالتك أو مشكلتك هنا بالتفصيل..."
                    className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all resize-none h-full min-h-[100px]"
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full md:w-auto md:mr-auto bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-2.5 px-6 text-sm rounded-xl flex items-center justify-center gap-2 shadow-md shadow-blue-600/20 transition-all active:scale-[0.98]"
                >
                  {isSubmitting ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4 ml-1" />
                      إرسال الرسالة
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
                
          {/* الجانب الأيمن: معلومات التواصل (Light Theme) */}
          <div className="lg:w-2/5 bg-slate-50 p-6 sm:p-8 relative overflow-hidden border-r border-slate-100">
            {/* دوائر جمالية ناعمة */}
            <div className="absolute top-0 left-0 w-40 h-40 bg-blue-100/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-amber-100/40 rounded-full blur-3xl translate-y-1/2 translate-x-1/2 pointer-events-none" />

            <h3 className="text-lg font-black text-slate-900 mb-1 relative z-10">معلومات الاتصال</h3>
            <p className="text-slate-500 text-xs mb-8 relative z-10">
              يسعدنا استقبالك في مقرنا أو الرد عليك هاتفياً.
            </p>

            <div className="space-y-6 relative z-10">
              <ContactInfoCard 
                icon={<Phone className="w-4 h-4" />}
                title="الدعم والمبيعات"
                details={['+967 779 549 785']}
              />
              <ContactInfoCard 
                icon={<Mail className="w-4 h-4" />}
                title="البريد الإلكتروني"
                details={['support@ghyar.com']}
              />
              <ContactInfoCard 
                icon={<MapPin className="w-4 h-4" />}
                title="المركز الرئيسي"
                details={['صنعاء، شارع الستين']}
              />
            </div>

            {/* ساعات العمل المصغرة */}
            <div className="mt-10 bg-white border border-slate-200 rounded-xl p-4 relative z-10 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-amber-500" />
                  <h4 className="font-bold text-slate-800 text-sm">ساعات العمل</h4>
                </div>
                <div className="flex items-center gap-1.5 bg-emerald-50 px-2 py-1 rounded-md border border-emerald-100">
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <span className="text-[10px] font-bold text-emerald-600">متاح الآن</span>
                </div>
              </div>
              <p className="text-xs text-slate-500">من السبت إلى الخميس: 8 ص - 8 م</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

// --- Helper Components ---

function ContactInfoCard({ icon, title, details }: { icon: React.ReactNode, title: string, details: string[] }) {
  return (
    <div className="flex items-center gap-3 group">
      <div className="w-10 h-10 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-blue-600 group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors shadow-sm shrink-0">
        {icon}
      </div>
      <div>
        <h4 className="text-xs font-bold text-slate-400 mb-0.5">{title}</h4>
        {details.map((detail, idx) => (
          <p key={idx} className="text-sm font-bold text-slate-700" dir={detail.startsWith('+') ? 'ltr' : 'rtl'}>
            {detail}
          </p>
        ))}
      </div>
    </div>
  );
}

function InputField({ label, placeholder, type, dir = 'rtl' }: { label: string, placeholder: string, type: string, dir?: string }) {
  return (
    <div>
      <label className="block text-xs font-bold text-slate-700 mb-1.5">{label}</label>
      <input 
        type={type} 
        placeholder={placeholder}
        dir={dir}
        required
        className="w-full bg-slate-50 border border-slate-200 text-slate-700 py-2.5 px-3.5 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all placeholder:text-slate-400"
      />
    </div>
  );
}