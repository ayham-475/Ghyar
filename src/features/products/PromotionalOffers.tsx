'use client';
import React, { useState, useEffect } from 'react';
import { 
  Timer, 
  ArrowLeft, 
  Percent, 
  Truck, 
  Zap, 
  Sparkles,
  ShieldCheck,
  ArrowUpRight
} from 'lucide-react';

export default function PromotionalOffers() {
  return (
    <section className="py-16 bg-white relative overflow-hidden" dir="rtl">
      {/* خلفية ناعمة جداً تدمج الأبيض مع لمسة رمادي مزرق */}
      <div className="absolute top-0 inset-x-0 h-full bg-gradient-to-b from-slate-50/50 to-white pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ترويسة القسم */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-bold mb-4">
              <Zap className="w-4 h-4 fill-blue-500" />
              <span>فرص لا تفوت</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mb-3">
              عروض <span className="text-blue-600">غِـيَـار</span> الاستثنائية
            </h2>
            <p className="text-slate-500 text-sm max-w-xl">
              اكتشف أفضل الخصومات على قطع الغيار الأصلية وباقات الصيانة المختارة بعناية لسيارتك. وفر أكثر وتسوق بثقة.
            </p>
          </div>
          <button className="group text-sm font-bold text-slate-600 hover:text-blue-600 bg-white border border-slate-200 hover:border-blue-200 px-6 py-3 rounded-2xl transition-all shadow-sm hover:shadow flex items-center gap-2">
            تصفح كافة العروض
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </button>
        </div>

        {/* شبكة العروض (Bento Grid) المضيئة */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          
          {/* العرض الرئيسي (يأخذ مساحة عمودين) */}
          <div className="lg:col-span-2 group bg-white rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:border-blue-100 transition-colors flex flex-col md:flex-row relative">
            
            {/* تأثيرات لونية ناعمة في الخلفية */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />
            
            <div className="relative z-10 p-8 md:p-10 flex-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-xs font-bold mb-6 w-fit border border-red-100">
                <Timer className="w-4 h-4" />
                <span>ينتهي العرض قريباً</span>
              </div>
              
              <h3 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-tight">
                أمانك أولاً.. خصومات تصل إلى <br />
                <span className="text-blue-600">40% على أنظمة الفرامل</span>
              </h3>
              
              <p className="text-slate-500 text-sm mb-8 max-w-md leading-relaxed">
                اضمن أداءً مثالياً وتوقفاً آمناً لسيارتك. تسوق الآن الفحمات والهوبات الأصلية من أشهر الماركات العالمية (تويوتا، بوش، بريمبو) بأسعار لا تُنافس.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mt-auto">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3.5 rounded-xl transition-all active:scale-95 flex items-center gap-2 shadow-lg shadow-blue-600/20">
                  اغتنم العرض الآن
                  <ArrowUpRight className="w-5 h-5" />
                </button>
                <CountdownTimer />
              </div>
            </div>

            {/* الجانب الرسومي المضيء للعرض الرئيسي */}
            <div className="relative z-10 w-full md:w-80 h-64 md:h-auto bg-gradient-to-br from-slate-50 to-blue-50/30 flex items-center justify-center p-8 border-r border-slate-50">
               {/* رسم توضيحي نظيف وأنيق (Abstract Graphic) */}
               <div className="w-56 h-56 rounded-full border-[12px] border-white bg-slate-100 flex items-center justify-center relative shadow-xl group-hover:scale-105 transition-transform duration-500">
                  <div className="w-36 h-36 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-inner">
                    <ShieldCheck className="w-12 h-12 text-blue-200" />
                  </div>
                  {/* لمسة برتقالية تعبر عن الكليبر */}
                  <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-10 h-20 bg-amber-500 rounded-xl shadow-lg border-4 border-white" />
               </div>
            </div>
          </div>

          {/* العمود الأيسر (العروض الفرعية) */}
          <div className="flex flex-col gap-6 lg:gap-8">
            
            {/* العرض الفرعي 1 (الشحن المجاني) */}
            <div className="group bg-gradient-to-br from-blue-50 to-white rounded-[2rem] p-8 relative overflow-hidden shadow-sm hover:shadow-md border border-blue-100 transition-all h-full flex flex-col justify-between">
              <div className="absolute -left-10 -top-10 w-32 h-32 bg-blue-100/50 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-5 shadow-sm border border-blue-50">
                  <Truck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">شحن مجاني للقطع الثقيلة</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                  احصل على توصيل مجاني لورشتك عند طلب المحركات، الجيربوكس، أو المساعدات بقيمة تتجاوز $500.
                </p>
              </div>
              
              <button className="relative z-10 w-full bg-white text-blue-600 border border-blue-100 font-bold px-4 py-3 rounded-xl text-sm hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all flex items-center justify-center gap-2 group/btn">
                استخدم الكود: HEAVY
                <ArrowLeft className="w-4 h-4 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all" />
              </button>
            </div>

            {/* العرض الفرعي 2 (باقات الصيانة) */}
            <div className="group bg-gradient-to-br from-amber-50 to-white rounded-[2rem] p-8 relative overflow-hidden shadow-sm hover:shadow-md border border-amber-100 transition-all h-full flex flex-col justify-between">
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-amber-100/50 rounded-full blur-2xl" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-5">
                   <div className="w-12 h-12 bg-white text-amber-500 rounded-2xl flex items-center justify-center shadow-sm border border-amber-50">
                     <Sparkles className="w-6 h-6" />
                   </div>
                   <span className="bg-amber-100/50 text-amber-700 text-xs font-bold px-3 py-1.5 rounded-lg">
                     الأكثر طلباً
                   </span>
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">باقات الصيانة الدورية</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">
                  وفر جهدك ومالك. باقات متكاملة تشمل (زيت المكينة، فلتر الزيت، فلتر الهواء) مجهزة خصيصاً لموديل سيارتك.
                </p>
              </div>
              
              <button className="relative z-10 w-full bg-white text-amber-600 border border-amber-200 font-bold px-4 py-3 rounded-xl text-sm hover:bg-amber-500 hover:text-white hover:border-amber-500 transition-all flex items-center justify-center gap-2">
                عرض الباقات
                <Percent className="w-4 h-4" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

// --- Helper Component: Countdown Timer (Light Theme) ---
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 48,
    minutes: 35,
    seconds: 12
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else {
            minutes = 59;
            hours--;
          }
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex items-center gap-2" dir="ltr">
      <TimerBlock value={timeLeft.hours} label="ساعة" />
      <span className="text-slate-300 font-black mb-4">:</span>
      <TimerBlock value={timeLeft.minutes} label="دقيقة" />
      <span className="text-slate-300 font-black mb-4">:</span>
      <TimerBlock value={timeLeft.seconds} label="ثانية" />
    </div>
  );
}

function TimerBlock({ value, label }: { value: number, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white border border-slate-100 text-blue-600 font-mono font-black text-lg w-12 h-12 flex items-center justify-center rounded-xl shadow-sm mb-1.5">
        {value.toString().padStart(2, '0')}
      </div>
      <span className="text-[10px] text-slate-500 font-bold">{label}</span>
    </div>
  );
}