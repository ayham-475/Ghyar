'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  Search,
  ChevronDown,
  Plus,
  Check,
  Tag,
  Headphones,
  Sparkles,
  X,
} from 'lucide-react';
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
      className="relative w-full min-h-[620px] sm:min-h-[680px] lg:min-h-[740px] bg-[#041523] overflow-hidden pt-8 pb-24 sm:pt-12 sm:pb-28 lg:py-24 flex items-center"
    >
      {/* ================================================================= */}
      {/* 1. الخلفية المدمجة المتجاوبة مع جميع الشاشات                      */}
      {/* ================================================================= */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/OIP.webp"
          alt="سيارة تويوتا - منصة غيار لقطع غيار السيارات"
          fill
          priority
          quality={95}
          className="object-cover object-[28%_top] sm:object-[20%_center] lg:object-[15%_center] scale-100 lg:scale-[0.95] transition-transform duration-1000"
        />

        {/* طبقة تباين إضافية للهاتف لضمان وضوح النصوص 100% */}
        <div className="absolute inset-0 bg-[#041523]/75 md:bg-transparent" />

        {/* تدرج أفقي ناعم للتابلت والحاسوب */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-[#041523]/65 to-[#041523]/92" />

        {/* تدرج علوي وسفلي لدمج الصورة مع الشريط العلوي والقسم التالي */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#041523]/85 via-transparent to-[#041523]" />

        {/* شبكة الخطوط الهندسية الرقمية الخفيفة */}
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
        {/* أ. القسم العلوي: الشارة والعنوان */}
        <div className="flex flex-col items-start text-right mb-7 sm:mb-9 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#092D46]/90 border border-[#38BDF8]/30 mb-4 sm:mb-5 shadow-lg backdrop-blur-md">
            <span className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#F59E0B] animate-pulse shadow-[0_0_8px_#F59E0B]" />
            <span className="text-[11.5px] sm:text-[12.5px] font-extrabold text-sky-100 tracking-wide">
              المنصة الأولى لقطع غيار السيارات في اليمن
            </span>
          </div>

          <h1 className="text-[30px] sm:text-[44px] md:text-[52px] lg:text-[56px] font-black text-white leading-[1.2] tracking-tight drop-shadow-lg">
            كل ما تحتاجه لسيارتك
            <br />
            <span className="relative inline-block text-[#FBBF24] mt-1.5 sm:mt-2">
              في مكان واحد
              <span className="absolute -bottom-1.5 sm:-bottom-2 right-0 w-full h-[3px] sm:h-[4px] bg-gradient-to-l from-[#F59E0B] via-[#FBBF24]/60 to-transparent rounded-full" />
            </span>
          </h1>

          <p className="text-[14px] sm:text-[16px] md:text-[17.5px] font-bold text-slate-200/95 mt-4 sm:mt-6 max-w-xl leading-relaxed drop-shadow">
            قطع غيار أصلية ومضمونة من أفضل المتاجر المعتمدة في صنعاء وجميع المحافظات، بأسعار تنافسية وتوصيل سريع.
          </p>
        </div>

        {/* ب. شريط البحث الهجين الرئيسي */}
        <form
          onSubmit={(e) => e.preventDefault()}
          className="w-full bg-white/95 hover:bg-white rounded-2xl p-2 sm:p-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2 sm:gap-2.5 mb-5 sm:mb-6 backdrop-blur-xl border border-white/40 transition-all duration-300 focus-within:ring-4 focus-within:ring-[#FBBF24]/30"
        >
          <div className="w-full flex-1 flex items-center gap-2.5 sm:gap-3.5 pr-3 pl-2 sm:pr-4">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث باسم القطعة، الرقم التسلسلي، أو رقم الشاصي..."
              className="w-full h-11 sm:h-12 bg-transparent text-[#0F172A] placeholder:text-slate-400 font-extrabold text-[13.5px] sm:text-[14.5px] focus:outline-none text-right"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="مسح البحث"
                className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <button
            type="submit"
            className="w-full md:w-auto h-[48px] sm:h-[52px] px-7 sm:px-9 rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#EAB308] hover:from-[#F59E0B] hover:to-[#D97706] text-[#0F172A] font-black text-[14.5px] sm:text-[15.5px] flex items-center justify-center gap-2 shrink-0 shadow-lg shadow-amber-500/20 transition-all cursor-pointer active:scale-[0.98]"
          >
            <Search className="w-4 h-4 stroke-[2.5]" />
            <span>ابحث الآن</span>
          </button>
        </form>

        {/* ج. فاصل التحديد المباشر للسيارة */}
        <div className="flex items-center gap-3 sm:gap-4 mb-3.5 sm:mb-4">
          <span className="text-[12.5px] sm:text-[13.5px] font-black text-[#7DD3FC] shrink-0 drop-shadow-md flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#FBBF24]" />
            أو حدد سيارتك للفلترة المباشرة:
          </span>
          <div className="flex-1 border-b border-dashed border-sky-400/30" />
        </div>

        {/* د. شبكة قوائم فلترة السيارة (2×2 في الجوال، 4 في التابلت، 5 في الحاسوب) */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2.5 sm:gap-3.5 mb-6 sm:mb-8">
          {VEHICLE_FILTERS.map((filter) => (
            <div
              key={filter.id}
              className="relative bg-white/95 rounded-xl px-3 sm:px-4 py-2.5 shadow-lg border border-white/60 flex flex-col justify-center hover:border-[#0EA5E9] hover:bg-white hover:-translate-y-0.5 transition-all duration-200 group"
            >
              <div className="flex items-center justify-between text-[10.5px] sm:text-[11px] font-extrabold text-slate-400 mb-1">
                <div className="flex items-center gap-1.5">
                  {filter.id === 'make' && (
                    <span className="w-3 h-2 sm:w-3.5 sm:h-2.5 rounded-sm bg-[#0EA5E9] inline-block" />
                  )}
                  {filter.id === 'model' && (
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-[#0EA5E9] inline-block" />
                  )}
                  {filter.id === 'year' && (
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-sm border-2 border-[#F59E0B] inline-block" />
                  )}
                  {filter.id === 'condition' && (
                    <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-[#10B981] inline-block" />
                  )}
                  <span>{filter.label}</span>
                </div>
              </div>

              <div className="relative flex items-center justify-between">
                <select
                  aria-label={filter.label}
                  value={selectedFilters[filter.id]}
                  onChange={(e) => handleFilterChange(filter.id, e.target.value)}
                  className="w-full appearance-none bg-transparent text-[#0F172A] font-black text-[12.5px] sm:text-[13.5px] focus:outline-none cursor-pointer pr-0 pl-5 text-right truncate"
                >
                  {filter.options.map((opt) => (
                    <option key={opt} value={opt} className="font-bold text-[#0F172A]">
                      {opt}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-[#0EA5E9] transition-colors pointer-events-none absolute left-0 shrink-0" />
              </div>
            </div>
          ))}

          {/* زر طلب قطعة خاصة: يمتد بعرض كامل في الجوال والتابلت، وعمود خامس في الحاسوب */}
          <button
            type="button"
            className="col-span-2 md:col-span-4 lg:col-span-1 min-h-[54px] sm:min-h-[62px] rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#EAB308] hover:from-[#F59E0B] hover:to-[#D97706] px-4 py-2.5 shadow-lg shadow-amber-500/15 flex items-center justify-between text-[#0F172A] hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-200 cursor-pointer group"
          >
            <div className="flex flex-col text-right flex-1 ml-2">
              <span className="text-[13.5px] sm:text-[14px] font-black leading-tight text-[#0F172A]">
                اطلب قطعة الآن
              </span>
              <span className="text-[11px] font-extrabold text-[#78350F] mt-0.5">
                غير متوفرة بالبحث؟ أرسل طلب تسعير
              </span>
            </div>
            <span className="w-8 h-8 rounded-lg bg-black/10 flex items-center justify-center font-black text-lg group-hover:scale-110 group-hover:bg-black/15 transition-all shrink-0">
              <Plus className="w-4 h-4 stroke-[3]" />
            </span>
          </button>
        </div>

        {/* هـ. شريط المزايا والموثوقية المتجاوب */}
        <div className="w-full bg-[#061E31]/85 border border-sky-400/20 rounded-2xl p-3.5 sm:py-4 sm:px-6 backdrop-blur-xl shadow-2xl">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:divide-x lg:divide-x-reverse lg:divide-sky-400/15">
            {TRUST_FEATURES.map((feat) => (
              <div
                key={feat.id}
                className="flex items-center justify-start sm:justify-center gap-2.5 sm:gap-3 bg-white/[0.03] lg:bg-transparent p-2 sm:p-0 rounded-xl"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#0A324E] border border-sky-400/30 flex items-center justify-center shrink-0 shadow-inner">
                  {feat.iconType === 'verified' && (
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#FBBF24] stroke-[2.5]" />
                  )}
                  {feat.iconType === 'compare' && (
                    <Tag className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#38BDF8]" />
                  )}
                  {feat.iconType === 'delivery' && (
                    <span className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full border-2 border-dashed border-[#FBBF24] block" />
                  )}
                  {feat.iconType === 'support' && (
                    <Headphones className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#38BDF8]" />
                  )}
                </div>
                <span className="text-[12px] sm:text-[13.5px] font-extrabold text-slate-100 leading-snug">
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