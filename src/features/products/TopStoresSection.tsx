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
  FileText,
  BadgePercent,
  RotateCcw,
} from 'lucide-react';
import { useAuthSession } from '../../Hooks/UseContext/useAuthSession';

export interface StoreCardItem {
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
  /** حقول اختيارية تفيد العميل والورشة */
  returnPolicyDays?: number;
  supportsB2BWholesale?: boolean;
  taxInvoiceAvailable?: boolean;
  avgResponseMinutes?: number;
}

export interface TopStoresSectionProps {
  /** قائمة المتاجر المراد عرضها (اختياري) */
  stores?: StoreCardItem[];
  /** نمط الجمهور: auto يقرأ صلاحية المستخدم تلقائياً */
  audience?: 'auto' | 'customer' | 'workshop';
  /** تخصيص الترويسة */
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  subtitle?: string;
  viewAllHref?: string;
  viewAllLabel?: string;
  /** نمط العرض */
  layout?: 'carousel' | 'grid';
  sectionBgClass?: string;
  isLoading?: boolean;
  emptyMessage?: string;
}

export default function TopStoresSection({
  stores = [],
  audience = 'auto',
  eyebrow,
  title,
  highlightedTitle,
  subtitle,
  viewAllHref = '/stores',
  viewAllLabel,
  layout = 'carousel',
  sectionBgClass = 'bg-white',
  isLoading = false,
  emptyMessage = 'لا توجد متاجر متاحة للعرض حالياً.',
}: TopStoresSectionProps) {
  const { role } = useAuthSession();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const safeStores = Array.isArray(stores) ? stores : [];

  const isWorkshopMode =
    audience === 'workshop' || (audience === 'auto' && role === 'workshop');

  const resolvedEyebrow =
    eyebrow ?? (isWorkshopMode ? 'موردو قطاع الأعمال B2B' : 'شركاء النجاح');

  const resolvedTitle =
    title ??
    (isWorkshopMode
      ? 'موردو الجملة المعتمدون لورشتك في'
      : 'أفضل المتاجر المعتمدة في');

  const resolvedHighlight = highlightedTitle ?? 'غِـيَـار';

  const resolvedSubtitle =
    subtitle ??
    (isWorkshopMode
      ? 'تعاقد واطلب مباشرة من تجار الجملة الموثقين بأسعار الورش، استجابة سريعة لطلبات التسعير، وفواتير ضريبية رسمية.'
      : 'تسوق من نخبة الموردين ومحلات قطع الغيار الموثوقة. نضمن لك جودة القطع، سرعة التوصيل، وتطابقها التام.');

  const resolvedViewAllLabel =
    viewAllLabel ??
    (isWorkshopMode ? 'عرض كل موردي الجملة' : 'عرض جميع المتاجر');

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -360 : 360,
      behavior: 'smooth',
    });
  };

  const isGrid = layout === 'grid';

  return (
    <section
      className={`py-10 sm:py-16 ${sectionBgClass} relative overflow-hidden`}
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
              <Store
                className={`w-4 h-4 sm:w-5 sm:h-5 ${
                  isWorkshopMode ? 'text-[#0057FF]' : 'text-amber-500'
                }`}
              />
              <span
                className={`text-xs sm:text-sm font-extrabold tracking-wider ${
                  isWorkshopMode ? 'text-[#0057FF]' : 'text-amber-600'
                }`}
              >
                {resolvedEyebrow}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight">
              {resolvedTitle}{' '}
              <span className="text-blue-600">{resolvedHighlight}</span>
            </h2>

            <p className="text-slate-500 mt-1.5 sm:mt-2 text-xs sm:text-sm max-w-xl leading-relaxed font-medium">
              {resolvedSubtitle}
            </p>
          </div>

          <div className="flex items-center gap-2 self-stretch sm:self-auto justify-between sm:justify-end">
            {!isGrid && safeStores.length > 2 && (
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
            )}

            {viewAllHref && (
              <Link
                href={viewAllHref}
                className="group inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-extrabold text-slate-700 bg-white border border-slate-200 hover:border-blue-300 hover:text-blue-600 px-4 sm:px-5 py-2.5 rounded-xl transition-all shadow-2xs hover:shadow"
              >
                <span>{resolvedViewAllLabel}</span>
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </Link>
            )}
          </div>
        </div>

        {/* حالة التحميل أو الفراغ أو عرض البطاقات */}
        {isLoading ? (
          <div
            className={
              isGrid
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
                : 'flex gap-4 sm:gap-6 overflow-hidden pb-4'
            }
          >
            {Array.from({ length: 3 }).map((_, idx) => (
              <div
                key={idx}
                className={`${
                  isGrid ? 'w-full' : 'w-[285px] sm:w-[340px] md:w-[375px] shrink-0'
                } h-[370px] rounded-[24px] bg-white border border-slate-200/80 animate-pulse overflow-hidden`}
              >
                <div className="h-32 bg-slate-100" />
                <div className="p-5 space-y-3">
                  <div className="h-5 w-44 bg-slate-100 rounded" />
                  <div className="h-3.5 w-32 bg-slate-100 rounded" />
                  <div className="h-3.5 w-40 bg-slate-100 rounded" />
                  <div className="h-11 w-full bg-slate-100 rounded-xl mt-8" />
                </div>
              </div>
            ))}
          </div>
        ) : safeStores.length === 0 ? (
          <div className="bg-slate-50 rounded-2xl border border-slate-200/80 p-10 text-center text-slate-500 text-sm font-bold">
            {emptyMessage}
          </div>
        ) : (
          <div
            ref={isGrid ? undefined : scrollRef}
            className={
              isGrid
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5'
                : 'flex overflow-x-auto gap-4 sm:gap-6 pb-4 sm:pb-6 snap-x snap-mandatory scroll-smooth [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
            }
          >
            {safeStores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                isWorkshopMode={isWorkshopMode}
                isGrid={isGrid}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

// ==========================================
// بطاقة المتجر الديناميكية (StoreCard)
// ==========================================
function StoreCard({
  store,
  isWorkshopMode,
  isGrid,
}: {
  store: StoreCardItem;
  isWorkshopMode: boolean;
  isGrid: boolean;
}) {
  return (
    <div
      className={`group bg-white rounded-[24px] sm:rounded-[2rem] overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-blue-200 transition-all duration-300 sm:hover:-translate-y-1 flex flex-col ${
        isGrid ? 'w-full' : 'shrink-0 w-[285px] sm:w-[340px] md:w-[375px] snap-start'
      }`}
    >
      {/* صورة الغلاف */}
      <div className="h-28 sm:h-32 w-full relative overflow-hidden bg-slate-100">
        <img
          src={store.bannerUrl}
          alt={`غلاف متجر ${store.name}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent opacity-85" />

        {/* الشارات العلوية */}
        <div className="absolute top-3 right-3 left-3 flex items-center justify-between gap-2">
          <div className="bg-white/95 backdrop-blur-xs px-2.5 sm:px-3 py-1 rounded-full flex items-center gap-1.5 shadow-xs">
            <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-600" />
            <span className="text-[10.5px] sm:text-[11px] font-extrabold text-slate-800">
              موثوقية {store.trustScore}%
            </span>
          </div>

          {isWorkshopMode && store.supportsB2BWholesale && (
            <span className="bg-[#0A1128]/90 text-[#FDE047] border border-amber-400/40 px-2.5 py-1 rounded-full text-[10px] font-black flex items-center gap-1 shadow">
              <BadgePercent className="w-3.5 h-3.5" />
              <span>جملة B2B</span>
            </span>
          )}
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
        <div className="mb-4">
          <div className="flex items-center gap-1.5 mb-1.5">
            <h3 className="text-[17px] sm:text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
              {store.name}
            </h3>
            {store.isVerified && (
              <span title="متجر موثق ومعتمد" className="shrink-0">
                <BadgeCheck className="w-4 h-4 sm:w-5 sm:h-5 text-blue-600 fill-blue-50" />
              </span>
            )}
          </div>

          <div className="flex flex-col gap-1.5 mt-2.5">
            <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-slate-400 shrink-0" />
              <span className="truncate font-semibold">{store.location}</span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm text-emerald-600 font-bold">
              <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span className="truncate">
                {isWorkshopMode && store.avgResponseMinutes
                  ? `متوسط رد التسعير: ${store.avgResponseMinutes} دقيقة • ${store.deliveryTime}`
                  : store.deliveryTime}
              </span>
            </div>

            {/* معلومة إضافية متكيفة: فاتورة ضريبية للورش أو سياسة الاسترجاع للأفراد */}
            {isWorkshopMode && store.taxInvoiceAvailable ? (
              <div className="flex items-center gap-2 text-xs text-indigo-700 font-extrabold">
                <FileText className="w-3.5 h-3.5 shrink-0" />
                <span>يوفر فاتورة ضريبية رسمية للورش</span>
              </div>
            ) : store.returnPolicyDays ? (
              <div className="flex items-center gap-2 text-xs text-slate-500 font-bold">
                <RotateCcw className="w-3.5 h-3.5 text-blue-500 shrink-0" />
                <span>سياسة استرجاع خلال {store.returnPolicyDays} أيام</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* وسوم التخصصات */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-5 mt-auto">
          {store.specialties.map((spec, idx) => (
            <span
              key={idx}
              className="text-[11px] sm:text-xs font-bold text-slate-600 bg-slate-50 px-2.5 sm:px-3 py-1 rounded-lg border border-slate-100"
            >
              {spec}
            </span>
          ))}
        </div>

        {/* أزرار الدخول للمتجر (تتكيّف للورشة بإضافة زر طلب تسعيرة مباشر) */}
        <div className="flex items-center gap-2">
          <Link
            href={`/stores/${store.slug}`}
            className={`flex-1 h-11 rounded-xl text-xs sm:text-sm font-black active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 ${
              isWorkshopMode
                ? 'bg-[#0A1128] text-[#FDE047] hover:bg-[#0057FF] hover:text-white'
                : 'text-blue-600 bg-blue-50/70 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600'
            }`}
          >
            <span>
              {isWorkshopMode ? 'تصفح بأسعار الورش' : 'تصفح قطع المتجر'}
            </span>
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          </Link>

          {isWorkshopMode && (
            <Link
              href={`/rfq?store=${store.id}`}
              title="إرسال طلب تسعير لهذا المتجر"
              className="h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-amber-50 hover:border-amber-300 text-slate-700 hover:text-amber-900 text-xs font-black flex items-center justify-center gap-1 shrink-0 transition-colors"
            >
              <FileText className="w-4 h-4 text-amber-600" />
              <span>تسعير</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}