'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Search, ChevronDown, Plus, Check, Tag, Headphones, Sparkles } from 'lucide-react';
import { VEHICLE_FILTERS, TRUST_FEATURES } from '../features/data/landingData';

export default function HeroSearchSection() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({
    make: 'تويوتا (Toyota)',
    model: 'كامري (Camry)',
    year: '2020 - 2026',
    condition: 'أصلي وكالة',
  });

  const handleFilterChange = (id: string, value: string) => {
    setSelectedFilters((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <section 
      dir="rtl" 
      className="relative w-full min-h-[680px] lg:min-h-[740px] bg-[#041523] overflow-hidden pt-12 pb-20 lg:py-24 flex items-center"
    >
      {/* ================================================================= */}
      {/* 1. الخلفية المدمجة (تم إزالة الخط الفاصل وجعل الصورة كاملة وواضحة) */}
      {/* ================================================================= */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        
        {/* الصورة الأساسية: تغطي الشاشة، مصغرة قليلاً، ومركزة في الجهة اليسرى */}
        <Image
          src="/OIP.webp"
          alt="سيارة تويوتا - منصة غيار لقطع غيار السيارات"
          fill
          priority
          quality={100}
          // تم استخدام object-[15%_center] لسحب السيارة لليسار، و scale-[0.95] لتصغيرها قليلاً لتظهر كاملة
          className="object-cover object-[15%_center] scale-[0.95] transition-transform duration-1000"
        />

        {/* 
          السر هنا لإزالة الخط: 
          تدرج لوني يغطي الشاشة كاملة، يبدأ شفافاً من اليسار (فوق السيارة) 
          ويتدرج بنعومة إلى كحلي شبه شفاف (90%) في اليمين (تحت النصوص) 
        */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#041523]/60 to-[#041523]/90" />
        
        {/* تدرج علوي وسفلي لدمج الصورة مع القائمة العلوية والقسم السفلي */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#041523]/80 via-transparent to-[#041523]" />

        {/* شبكة الخطوط الهندسية الرقمية الخفيفة لتعزيز الطابع التقني */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* ================================================================= */}
      {/* 2. المحتوى الرئيسي لقسم الـ Hero                                  */}
      {/* ================================================================= */}
      <div className="relative z-10 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* أ. القسم العلوي: الشارة والعنوان (في الجهة اليمنى) */}
        <div className="flex flex-col items-start text-right mb-9 max-w-2xl">
          
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#092D46]/90 border border-[#38BDF8]/30 mb-5 shadow-lg backdrop-blur-md">
            <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_#F59E0B]" />
            <span className="text-[12.5px] font-extrabold text-sky-100 tracking-wide">
              المنصة الأولى لقطع غيار السيارات في اليمن
            </span>
          </div>

          <h1 className="text-[36px] sm:text-[48px] md:text-[56px] font-black text-white leading-[1.18] tracking-tight drop-shadow-lg">
            كل ما تحتاجه لسيارتك
            <br />
            <span className="relative inline-block text-[#FBBF24] mt-2">
              في مكان واحد
              <span className="absolute -bottom-2 right-0 w-full h-[4px] bg-gradient-to-l from-[#F59E0B] via-[#FBBF24]/60 to-transparent rounded-full" />
            </span>
          </h1>

          <p className="text-[15.5px] md:text-[17.5px] font-bold text-slate-200/95 mt-6 max-w-xl leading-relaxed drop-shadow">
            قطع غيار أصلية ومضمونة من أفضل المتاجر المعتمدة في صنعاء وجميع المحافظات، بأسعار تنافسية وتوصيل سريع.
          </p>
        </div>

        {/* ب. شريط البحث الهجين الرئيسي */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full bg-white/95 hover:bg-white rounded-2xl p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-center justify-between gap-2.5 mb-6 backdrop-blur-xl border border-white/40 transition-all duration-300 focus-within:ring-4 focus-within:ring-[#FBBF24]/30"
        >
          <div className="w-full flex-1 flex items-center gap-3.5 pr-4">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم القطعة، الرقم التسلسلي، أو رقم الشاصي (مثال: فلاتر زيت، فحمات كامري...)"
              className="w-full h-12 bg-transparent text-[#0F172A] placeholder:text-slate-400 font-extrabold text-[14.5px] focus:outline-none text-right"
            />
          </div>

          <button
            type="submit"
            className="w-full md:w-auto h-[52px] px-9 rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#EAB308] hover:from-[#F59E0B] hover:to-[#D97706] text-[#0F172A] font-black text-[15.5px] flex items-center justify-center gap-2.5 shrink-0 shadow-lg shadow-amber-500/20 transition-all cursor-pointer transform active:scale-[0.98]"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span>ابحث الآن</span>
          </button>
        </form>

        {/* ج. فاصل التحديد المباشر للسيارة */}
        <div className="flex items-center gap-4 mb-4">
          <span className="text-[13.5px] font-black text-[#7DD3FC] shrink-0 drop-shadow-md flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
            أو حدد سيارتك للفلترة المباشرة من القوائم:
          </span>
          <div className="flex-1 border-b border-dashed border-sky-400/30" />
        </div>

        {/* د. شبكة قوائم فلترة السيارة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 mb-8">
          {VEHICLE_FILTERS.map((filter) => (
            <div
              key={filter.id}
              className="relative bg-white/95 rounded-xl px-4 py-2.5 shadow-lg border border-white/60 flex flex-col justify-center hover:border-[#0EA5E9] hover:bg-white hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-400 mb-1">
                <div className="flex items-center gap-1.5">
                  {filter.id === 'make' && <span className="w-3.5 h-2.5 rounded-sm bg-[#0EA5E9] inline-block" />}
                  {filter.id === 'model' && <span className="w-3 h-3 rounded-full border-2 border-[#0EA5E9] inline-block" />}
                  {filter.id === 'year' && <span className="w-3 h-3 rounded-sm border-2 border-[#F59E0B] inline-block" />}
                  {filter.id === 'condition' && <span className="w-3 h-3 rounded-full bg-[#10B981] inline-block" />}
                  <span>{filter.label}</span>
                </div>
              </div>

              <div className="relative flex items-center justify-between">
                <select
                  aria-label={filter.label}
                  value={selectedFilters[filter.id]}
                  onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                  className="w-full appearance-none bg-transparent text-[#0F172A] font-black text-[13.5px] focus:outline-none cursor-pointer pr-0 pl-5 text-right"
                >
                  {filter.options.map((opt) => (
                    <option key={opt} value={opt} className="font-bold text-[#0F172A]">
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#0EA5E9] transition-colors pointer-events-none absolute left-0" />
              </div>
            </div>
          ))}

          <button
            type="button"
            className="h-full min-h-[62px] rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#EAB308] hover:from-[#F59E0B] hover:to-[#D97706] px-4 py-2.5 shadow-lg shadow-amber-500/15 flex items-center justify-between text-[#0F172A] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer group"
          >
            <div className="flex flex-col text-right flex-1 ml-2">
              <span className="text-[14px] font-black leading-tight text-[#0F172A]">
                اطلب قطعة الآن
              </span>
              <span className="text-[11px] font-extrabold text-[#78350F] mt-0.5">
                غير متوفرة بالبحث؟
              </span>
            </div>
            <span className="w-8 h-8 rounded-lg bg-black/10 flex items-center justify-center font-black text-lg group-hover:scale-110 group-hover:bg-black/15 transition-all shrink-0">
              <Plus className="w-4 h-4 stroke-[3]" />
            </span>
          </button>
        </div>

        {/* هـ. شريط المزايا والموثوقية */}
        <div className="w-full bg-[#061E31]/80 border border-sky-400/20 rounded-2xl py-4 px-6 backdrop-blur-xl shadow-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y lg:divide-y-0 lg:divide-x lg:divide-x-reverse divide-sky-400/15">
            {TRUST_FEATURES.map((feat) => (
              <div key={feat.id} className="flex items-center justify-center gap-3 pt-2.5 lg:pt-0 first:pt-0">
                <div className="w-8 h-8 rounded-full bg-[#0A324E] border border-sky-400/30 flex items-center justify-center shrink-0 shadow-inner">
                  {feat.iconType === 'verified' && <Check className="w-4 h-4 text-[#FBBF24] stroke-[2.5]" />}
                  {feat.iconType === 'compare' && <Tag className="w-4 h-4 text-[#38BDF8]" />}
                  {feat.iconType === 'delivery' && <span className="w-3.5 h-3.5 rounded-full border-2 border-dashed border-[#FBBF24] block" />}
                  {feat.iconType === 'support' && <Headphones className="w-4 h-4 text-[#38BDF8]" />}
                </div>
                <span className="text-[13.5px] font-extrabold text-slate-100">
                  {feat.title}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}