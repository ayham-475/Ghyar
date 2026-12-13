'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Timer,
  ArrowLeft,
  Percent,
  Truck,
  Zap,
  Sparkles,
  ShieldCheck,
  ArrowUpRight,
  Check,
  Copy,
} from 'lucide-react';

export default function PromotionalOffers() {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = () => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText('HEAVY').catch(() => {});
    }
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2200);
  };

  return (
    <section
      className="py-12 sm:py-16 bg-white relative overflow-hidden"
      dir="rtl"
    >
      {/* خلفية ناعمة تدمج الأبيض مع لمسة رمادي مزرق */}
      <div className="absolute top-0 inset-x-0 h-full bg-gradient-to-b from-slate-50/60 to-white pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ترويسة القسم المتجاوبة */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 sm:gap-6 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-xs sm:text-sm font-extrabold mb-3 sm:mb-4">
              <Zap className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-blue-500" />
              <span>فرص لا تفوت</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-slate-900 mb-2 sm:mb-3 leading-tight">
              عروض <span className="text-blue-600">غِـيَـار</span> الاستثنائية
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm max-w-xl leading-relaxed font-medium">
              اكتشف أفضل الخصومات على قطع الغيار الأصلية وباقات الصيانة المختارة بعناية لسيارتك. وفر أكثر وتسوق بثقة.
            </p>
          </div>

          <Link
            href="/offers"
            className="group w-full sm:w-auto justify-center text-xs sm:text-sm font-extrabold text-slate-700 hover:text-blue-600 bg-white border border-slate-200 hover:border-blue-200 px-5 sm:px-6 py-3 rounded-2xl transition-all shadow-2xs hover:shadow flex items-center gap-2 shrink-0"
          >
            <span>تصفح كافة العروض</span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>

        {/* شبكة العروض المتجاوبة (Bento Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 sm:gap-6 lg:gap-8">
          {/* العرض الرئيسي (عمودين في الحاسوب، عرض كامل في الجوال والتابلت) */}
          <div className="lg:col-span-2 group bg-white rounded-[24px] sm:rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/80 hover:border-blue-200 transition-colors flex flex-col md:flex-row relative">
            {/* تأثيرات لونية ناعمة في الخلفية */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-50 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

            <div className="relative z-10 p-5 sm:p-8 md:p-10 flex-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-1.5 bg-red-50 text-red-600 px-3 py-1.5 rounded-full text-[11px] sm:text-xs font-extrabold mb-4 sm:mb-6 w-fit border border-red-100">
                <Timer className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                <span>ينتهي العرض قريباً</span>
              </div>

              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 mb-3 sm:mb-4 leading-snug">
                أمانك أولاً.. خصومات تصل إلى{' '}
                <br className="hidden sm:inline" />
                <span className="text-blue-600">40% على أنظمة الفرامل</span>
              </h3>

              <p className="text-slate-500 text-xs sm:text-sm mb-6 sm:mb-8 max-w-md leading-relaxed font-medium">
                اضمن أداءً مثالياً وتوقفاً آمناً لسيارتك. تسوق الآن الفحمات والهوبات الأصلية من أشهر الماركات العالمية (تويوتا، بوش، بريمبو) بأسعار لا تُنافس.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 sm:gap-6 mt-auto">
                <Link
                  href="/offers/brakes"
                  className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs sm:text-sm px-6 sm:px-8 h-12 rounded-xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 shrink-0"
                >
                  <span>اغتنم العرض الآن</span>
                  <ArrowUpRight className="w-4 h-4 sm:w-5 sm:h-5" />
                </Link>

                <div className="flex justify-center sm:justify-start">
                  <CountdownTimer />
                </div>
              </div>
            </div>

            {/* الجانب الرسومي للعرض الرئيسي */}
            <div className="relative z-10 w-full md:w-72 lg:w-80 h-44 sm:h-56 md:h-auto bg-gradient-to-br from-slate-50 to-blue-50/40 flex items-center justify-center p-6 sm:p-8 border-t md:border-t-0 md:border-r border-slate-100">
              <div className="w-32 h-32 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-full border-[8px] sm:border-[12px] border-white bg-slate-100 flex items-center justify-center relative shadow-lg group-hover:scale-105 transition-transform duration-500">
                <div className="w-20 h-20 sm:w-28 sm:h-28 md:w-36 md:h-36 rounded-full border border-slate-200 bg-white flex items-center justify-center shadow-inner">
                  <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-blue-300" />
                </div>
                {/* لمسة برتقالية تعبر عن الكليبر */}
                <div className="absolute -left-2.5 sm:-left-4 top-1/2 -translate-y-1/2 w-6 h-12 sm:w-9 sm:h-16 md:w-10 md:h-20 bg-amber-500 rounded-lg sm:rounded-xl shadow-md border-2 sm:border-4 border-white" />
              </div>
            </div>
          </div>

          {/* العروض الفرعية: عمود واحد في الجوال، عمودان متجاوران في التابلت، وعمود مكدس في الحاسوب */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5 sm:gap-6 lg:gap-8">
            {/* العرض الفرعي 1 (الشحن المجاني + نسخ الكود) */}
            <div className="group bg-gradient-to-br from-blue-50/90 to-white rounded-[24px] sm:rounded-[2rem] p-6 sm:p-8 relative overflow-hidden shadow-2xs hover:shadow-md border border-blue-100 transition-all flex flex-col justify-between">
              <div className="absolute -left-10 -top-10 w-32 h-32 bg-blue-100/50 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white text-blue-600 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 shadow-2xs border border-blue-100">
                  <Truck className="w-5 h-5 sm:w-6 sm:h-6" />
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2">
                  شحن مجاني للقطع الثقيلة
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-6 leading-relaxed font-medium">
                  احصل على توصيل مجاني لورشتك عند طلب المحركات، الجيربوكس، أو المساعدات بقيمة تتجاوز $500.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCopyCode}
                className={`relative z-10 w-full h-11 rounded-xl text-xs sm:text-sm font-black border transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.98] ${
                  copiedCode
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-blue-600 border-blue-100 hover:bg-blue-600 hover:text-white hover:border-blue-600'
                }`}
              >
                {copiedCode ? (
                  <>
                    <Check className="w-4 h-4 stroke-[2.5]" />
                    <span>تم نسخ الكود: HEAVY</span>
                  </>
                ) : (
                  <>
                    <span>استخدم الكود: HEAVY</span>
                    <Copy className="w-3.5 h-3.5 opacity-80" />
                  </>
                )}
              </button>
            </div>

            {/* العرض الفرعي 2 (باقات الصيانة الدورية) */}
            <div className="group bg-gradient-to-br from-amber-50/90 to-white rounded-[24px] sm:rounded-[2rem] p-6 sm:p-8 relative overflow-hidden shadow-2xs hover:shadow-md border border-amber-100 transition-all flex flex-col justify-between">
              <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-amber-100/50 rounded-full blur-2xl pointer-events-none" />

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4 sm:mb-5">
                  <div className="w-11 h-11 sm:w-12 sm:h-12 bg-white text-amber-500 rounded-2xl flex items-center justify-center shadow-2xs border border-amber-100">
                    <Sparkles className="w-5 h-5 sm:w-6 sm:h-6" />
                  </div>
                  <span className="bg-amber-100/70 text-amber-800 text-[11px] sm:text-xs font-extrabold px-3 py-1 rounded-lg">
                    الأكثر طلباً
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 mb-2">
                  باقات الصيانة الدورية
                </h3>
                <p className="text-slate-500 text-xs sm:text-sm mb-5 sm:mb-6 leading-relaxed font-medium">
                  وفر جهدك ومالك. باقات متكاملة تشمل (زيت المكينة، فلتر الزيت، فلتر الهواء) مجهزة خصيصاً لموديل سيارتك.
                </p>
              </div>

              <Link
                href="/packages"
                className="relative z-10 w-full h-11 bg-white text-amber-600 border border-amber-200 font-black px-4 rounded-xl text-xs sm:text-sm hover:bg-amber-500 hover:text-white hover:border-amber-500 active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <span>عرض الباقات</span>
                <Percent className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- Helper Component: Countdown Timer ---
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 48,
    minutes: 35,
    seconds: 12,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else {
          seconds = 59;
          if (minutes > 0) {
            minutes--;
          } else if (hours > 0) {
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
    <div className="flex items-center gap-1.5 sm:gap-2" dir="ltr">
      <TimerBlock value={timeLeft.hours} label="ساعة" />
      <span className="text-slate-300 font-black mb-4">:</span>
      <TimerBlock value={timeLeft.minutes} label="دقيقة" />
      <span className="text-slate-300 font-black mb-4">:</span>
      <TimerBlock value={timeLeft.seconds} label="ثانية" />
    </div>
  );
}

function TimerBlock({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-white border border-slate-200/80 text-blue-600 font-mono font-black text-base sm:text-lg w-11 h-11 sm:w-12 sm:h-12 flex items-center justify-center rounded-xl shadow-2xs mb-1">
        {value.toString().padStart(2, '0')}
      </div>
      <span className="text-[10px] text-slate-500 font-extrabold">{label}</span>
    </div>
  );
}