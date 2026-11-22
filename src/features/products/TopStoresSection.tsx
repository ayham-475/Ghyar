'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import {
  Star,
  MapPin,
  BadgeCheck,
  Clock,
  ShieldCheck,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Store,
} from 'lucide-react';

// --- Types ---
interface TopStore {
  id: string;
  slug: string;
  name: string;
  bannerUrl: string;
  logoUrl: string;
  rating: number;
  reviewsCount: number;
  location: string;
  deliveryTime: string;
  specialties: string[];
  isVerified: boolean;
  trustScore: number;
}

// --- Mock Data ---
const topStores: TopStore[] = [
  {
    id: 'store-1',
    slug: 'alamana-toyota',
    name: 'مركز الأمانة لقطع تويوتا',
    bannerUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
    rating: 4.9,
    reviewsCount: 1284,
    location: 'صنعاء - شارع تعز',
    deliveryTime: 'توصيل خلال 24 ساعة',
    specialties: ['تويوتا', 'لكزس', 'أصلي'],
    isVerified: true,
    trustScore: 98,
  },
  {
    id: 'store-2',
    slug: 'alrowad-japanese',
    name: 'الرواد لقطع الغيار اليابانية',
    bannerUrl:
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1633526543814-9718c8922b7a?auto=format&fit=crop&w=200&q=80',
    rating: 4.7,
    reviewsCount: 856,
    location: 'صنعاء - شارع الستين',
    deliveryTime: 'توصيل فوري',
    specialties: ['نيسان', 'هوندا', 'فحمات'],
    isVerified: true,
    trustScore: 95,
  },
  {
    id: 'store-3',
    slug: 'qimmat-engines',
    name: 'قمة المحركات والزيوت',
    bannerUrl:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
    rating: 4.8,
    reviewsCount: 2105,
    location: 'عدن - المنصورة',
    deliveryTime: 'شحن لجميع المحافظات',
    specialties: ['زيوت', 'بواجي', 'صيانة'],
    isVerified: true,
    trustScore: 99,
  },
  {
    id: 'store-4',
    slug: 'korean-parts-world',
    name: 'عالم القطع الكورية',
    bannerUrl:
      'https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=200&q=80',
    rating: 4.6,
    reviewsCount: 420,
    location: 'تعز - الحوبان',
    deliveryTime: 'شحن خلال 48 ساعة',
    specialties: ['هيونداي', 'كيا', 'مساعدات'],
    isVerified: false,
    trustScore: 88,
  },
];
import { addProductService } from '../inventory/services/invontory.services';
export default function TopStoresSection() {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  

  return (
    <section
      className="py-10 sm:py-16 bg-white relative overflow-hidden"
      dir="rtl"
    >
      {/* عناصر تزيينية خلفية */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* ترويسة القسم المتجاوبة */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-7 sm:mb-10">
          <div>
            <div className="flex items-center gap-2 mb-1.5 sm:mb-2">
              <Store className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" />
              <span className="text-xs sm:text-sm font-extrabold text-amber-600 tracking-wider">
                شركاء النجاح
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
              أفضل المتاجر المعتمدة في{' '}
              <span className="text-blue-600">غِـيَـار</span>
            </h2>
            <p className="text-slate-500 mt-1.5 sm:mt-2 text-xs sm:text-sm max-w-xl leading-relaxed font-medium">
              تسوق من نخبة الموردين ومحلات قطع الغيار الموثوقة. نضمن لك جودة القطع، سرعة التوصيل، وتطابقها التام.
            </p>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
            {/* أزرار التمرير في التابلت والحاسوب */}
            <div className="hidden md:flex items-center gap-1.5 ml-1">
              <button
                type="button"
                onClick={() => handleScroll('right')}
                aria-label="المتجر السابق"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScroll('left')}
                aria-label="المتجر التالي"
                className="w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            <Link
              href="/stores"
              className="group inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-2xs hover:shadow"
            >
              <span>عرض جميع المتاجر</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>

        {/* حاوية التمرير الأفقي المتجاوبة */}
        <div
          ref={scrollRef}
          className="flex overflow-x-auto gap-4 sm:gap-6 pb-4 sm:pb-6 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {topStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>
      </div>
    </section>
  );
}

// --- Store Card Component ---
function StoreCard({ store }: { store: TopStore }) {
  return (
    <div className="group bg-white rounded-[24px] sm:rounded-[2rem] overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 sm:hover:-translate-y-1 flex flex-col shrink-0 w-[285px] sm:w-[340px] md:w-[375px] snap-start">
      {/* صورة الغلاف */}
      <div className="h-28 sm:h-32 w-full relative overflow-hidden bg-slate-100">
        <img
          src={store.bannerUrl}
          alt={`غلاف متجر ${store.name}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80" />

        {/* شارة الموثوقية */}
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/95 backdrop-blur-xs px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1.5 shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
          <span className="text-[10.5px] sm:text-[11px] font-extrabold text-slate-800">
            موثوقية {store.trustScore}%
          </span>
        </div>
      </div>

      <div className="px-4 sm:px-6 pb-5 sm:pb-6 relative flex-1 flex flex-col bg-white">
        {/* شعار المتجر والتقييم */}
        <div className="flex justify-between items-end -mt-10 sm:-mt-12 mb-3.5 sm:mb-4 relative z-10">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white rounded-2xl p-1 sm:p-1.5 shadow-md border border-slate-100 group-hover:border-blue-200 transition-colors">
            <div className="w-full h-full rounded-xl overflow-hidden bg-slate-50 relative">
              <img
                src={store.logoUrl}
                alt={`شعار ${store.name}`}
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-1.5 mb-1.5 sm:mb-2 bg-white px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl shadow-2xs border border-slate-100">
            <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400" />
            <span className="font-black text-slate-800 text-xs sm:text-sm">
              {store.rating}
            </span>
            <span className="text-[11px] text-slate-400 font-bold">
              ({store.reviewsCount})
            </span>
          </div>
        </div>

        {/* تفاصيل المتجر */}
        <div className="mb-4 sm:mb-5">
          <div className="flex items-center gap-1.5 mb-1.5 sm:mb-2">
            <h3 className="text-[17px] sm:text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
              {store.name}
            </h3>
            {store.isVerified && (
              <BadgeCheck
                className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 fill-blue-50 shrink-0"
                title="متجر موثق"
              />
            )}
          </div>

          <div className="flex flex-col gap-1.5 sm:gap-2 mt-2.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
              <span className="truncate font-semibold">{store.location}</span>
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-600 font-bold">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">{store.deliveryTime}</span>
            </div>
          </div>
        </div>

        {/* وسوم التخصصات */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 sm:mb-6 mt-auto">
          {store.specialties.map((spec, idx) => (
            <span
              key={idx}
              className="text-[11px] sm:text-xs font-bold text-slate-600 bg-slate-50 px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-lg border border-slate-100"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* زر الدخول للمتجر */}
        <Link
          href={`/stores/${store.slug}`}
          className="w-full h-11 rounded-xl text-xs sm:text-sm font-black text-blue-600 bg-blue-50/70 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2"
        >
          <span>تصفح قطع المتجر</span>
          <ArrowLeft className="w-4 h-4 opacity-100 sm:opacity-0 sm:-translate-x-2 sm:group-hover:opacity-100 sm:group-hover:translate-x-0 transition-all" />
        </Link>
      </div>
    </div>
  );
}