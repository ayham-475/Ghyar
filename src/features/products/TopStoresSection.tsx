'use client';

import React from 'react';
import { 
  Star, 
  MapPin, 
  BadgeCheck, 
  Clock, 
  ShieldCheck, 
  ArrowLeft, 
  Store 
} from 'lucide-react';

// --- Types ---
interface TopStore {
  id: string;
  name: string;
  bannerUrl: string; // رابط صورة الغلاف الحقيقية
  logoUrl: string;   // رابط صورة الشعار الحقيقية
  rating: number;
  reviewsCount: number;
  location: string;
  deliveryTime: string;
  specialties: string[];
  isVerified: boolean;
  trustScore: number;
}

// --- Mock Data (بيانات مع صور حقيقية) ---
const topStores: TopStore[] = [
  {
    id: 'store-1',
    name: 'مركز الأمانة لقطع تويوتا',
    bannerUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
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
    name: 'الرواد لقطع الغيار اليابانية',
    bannerUrl: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1633526543814-9718c8922b7a?auto=format&fit=crop&w=200&q=80',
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
    name: 'قمة المحركات والزيوت',
    bannerUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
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
    name: 'عالم القطع الكورية',
    bannerUrl: 'https://images.unsplash.com/photo-1530906358829-e84b2769270f?auto=format&fit=crop&w=800&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1572044162444-ad60f128bdea?auto=format&fit=crop&w=200&q=80',
    rating: 4.6,
    reviewsCount: 420,
    location: 'تعز - الحوبان',
    deliveryTime: 'شحن خلال 48 ساعة',
    specialties: ['هيونداي', 'كيا', 'مساعدات'],
    isVerified: false,
    trustScore: 88,
  }, {
    id: 'store-1',
    name: 'مركز الأمانة لقطع تويوتا',
    bannerUrl: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    logoUrl: 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
    rating: 4.9,
    reviewsCount: 1284,
    location: 'صنعاء - شارع تعز',
    deliveryTime: 'توصيل خلال 24 ساعة',
    specialties: ['تويوتا', 'لكزس', 'أصلي'],
    isVerified: true,
    trustScore: 98,
  }
];

export default function TopStoresSection() {
  return (
    <section className="py-16 bg-white relative overflow-hidden" dir="rtl">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-50 rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Store className="w-5 h-5 text-amber-500" />
              <span className="text-sm font-bold text-amber-600 tracking-wider">شركاء النجاح</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              أفضل المتاجر المعتمدة في <span className="text-blue-600">غِـيَـار</span>
            </h2>
            <p className="text-slate-500 mt-2 text-sm max-w-xl leading-relaxed">
              تسوق من نخبة الموردين ومحلات قطع الغيار الموثوقة. نضمن لك جودة القطع، سرعة التوصيل، وتطابقها التام.
            </p>
          </div>
          
          <button className="group flex items-center gap-2 text-sm font-bold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 px-5 py-2.5 rounded-xl transition-all shadow-sm hover:shadow">
            عرض جميع المتاجر
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </button>
        </div>

        {/* 
          Container for Horizontal Scroll 
          - flex & overflow-x-auto: لتمكين التمرير الأفقي
          - snap-x & snap-mandatory: لجعل البطاقات تستقر بنعومة عند التمرير
          - scrollbar-hide classes: لإخفاء شريط التمرير في جميع المتصفحات
        */}
        <div className="flex overflow-x-auto gap-6 pb-8 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {topStores.map((store) => (
            <StoreCard key={store.id} store={store} />
          ))}
        </div>

      </div>
    </section>
  );
}

// --- Card Component ---
function StoreCard({ store }: { store: TopStore }) {
  return (
    <div className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl hover:border-blue-100 transition-all duration-300 transform hover:-translate-y-1 flex flex-col shrink-0 w-[320px] md:w-[380px] snap-center">
      
      {/* Banner Image Area */}
      <div className="h-32 w-full relative overflow-hidden bg-slate-100">
        <img 
          src={store.bannerUrl} 
          alt={`غلاف متجر ${store.name}`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80" />
        
        {/* Trust Score Badge */}
        <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-sm">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-[11px] font-bold text-slate-800">
            موثوقية {store.trustScore}%
          </span>
        </div>
      </div>

      <div className="px-6 pb-6 relative flex-1 flex flex-col bg-white">
        {/* Store Logo (Overlapping Banner) */}
        <div className="flex justify-between items-end -mt-12 mb-4 relative z-10">
          <div className="w-24 h-24 bg-white rounded-2xl p-1.5 shadow-lg border border-slate-100 group-hover:border-blue-200 transition-colors">
            <div className="w-full h-full rounded-xl overflow-hidden bg-slate-50 relative">
               <img 
                 src={store.logoUrl} 
                 alt={`شعار ${store.name}`}
                 className="w-full h-full object-cover"
               />
            </div>
          </div>
          
          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-2 bg-white px-3 py-1.5 rounded-xl shadow-sm border border-slate-100">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="font-black text-slate-800">{store.rating}</span>
            <span className="text-xs text-slate-400 font-bold">({store.reviewsCount})</span>
          </div>
        </div>

        {/* Store Info */}
        <div className="mb-5">
          <div className="flex items-center gap-1.5 mb-2">
            <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
              {store.name}
            </h3>
            {store.isVerified && (
              <BadgeCheck className="w-5 h-5 text-blue-600 fill-blue-50 shrink-0" title="متجر موثق" />
            )}
          </div>
          
          <div className="flex flex-col gap-2 mt-3">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate font-medium">{store.location}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-emerald-600 font-bold">
              <Clock className="w-4 h-4 shrink-0" />
              <span className="truncate">{store.deliveryTime}</span>
            </div>
          </div>
        </div>

        {/* Specialties Tags */}
        <div className="flex flex-wrap gap-2 mb-6 mt-auto">
          {store.specialties.map((spec, idx) => (
            <span 
              key={idx} 
              className="text-xs font-bold text-slate-600 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* Action Button */}
        <button className="w-full py-3 rounded-xl text-sm font-bold text-blue-600 bg-blue-50/50 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300 flex items-center justify-center gap-2">
          تصفح قطع المتجر
          <ArrowLeft className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
        </button>
      </div>
    </div>
  );
}