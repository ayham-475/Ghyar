'use client';

import React, { useMemo, useState } from 'react';
import {
  Store,
  BadgeCheck,
  Star,
  ShieldCheck,
  Clock,
  Truck,
  Check,
  Award,
  MapPin,
} from 'lucide-react';
import { BuyerMode, QualityGrade, StoreOfferItem } from '../types';

interface StoreOffersComparisonProps {
  offers: StoreOfferItem[];
  selectedOfferId: string;
  buyerMode: BuyerMode;
  onSelectOffer: (offer: StoreOfferItem) => void;
}

const QUALITY_INFO: Record<
  QualityGrade,
  { label: string; tagBg: string; tagText: string }
> = {
  OES_Genuine: {
    label: 'أصلي وكالة (OES)',
    tagBg: 'bg-blue-50 border-blue-200',
    tagText: 'text-[#0057FF]',
  },
  OEM: {
    label: 'أصلي مصنع (OEM)',
    tagBg: 'bg-emerald-50 border-emerald-200',
    tagText: 'text-emerald-700',
  },
  Premium_Aftermarket: {
    label: 'بديل ممتاز',
    tagBg: 'bg-indigo-50 border-indigo-200',
    tagText: 'text-indigo-700',
  },
  Standard_Aftermarket: {
    label: 'بديل اقتصادي',
    tagBg: 'bg-slate-100 border-slate-200',
    tagText: 'text-slate-700',
  },
};

export const StoreOffersComparison = ({
  offers,
  selectedOfferId,
  buyerMode,
  onSelectOffer,
}: StoreOffersComparisonProps) => {
  const [gradeFilter, setGradeFilter] = useState<'ALL' | QualityGrade>('ALL');

  const filteredOffers = useMemo(() => {
    if (gradeFilter === 'ALL') return offers;
    return offers.filter((o) => o.qualityGrade === gradeFilter);
  }, [offers, gradeFilter]);

  return (
    <section
      className="bg-white rounded-3xl border border-slate-200/90 p-4 sm:p-6 shadow-2xs space-y-4"
      dir="rtl"
    >
      {/* ترويسة القسم + فلاتر درجة الجودة */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-3.5">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#0057FF] border border-blue-200 flex items-center justify-center shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-[15.5px] sm:text-[16.5px] font-black text-[#0F172A]">
              عروض المتاجر المعتمدة ({offers.length} خيارات)
            </h2>
            <p className="text-[11px] font-bold text-slate-500">
              قارن بين الوكالة والبدائل المعتمدة والضمان واختر العرض الأنسب لك
            </p>
          </div>
        </div>

        {/* شريط تصفية الجودة */}
        <div
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          className="flex items-center gap-1.5 overflow-x-auto [&::-webkit-scrollbar]:hidden"
        >
          {(
            [
              { key: 'ALL', label: 'الكل' },
              { key: 'OES_Genuine', label: 'وكالة OES' },
              { key: 'OEM', label: 'أصلي OEM' },
              { key: 'Premium_Aftermarket', label: 'بديل ممتاز' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setGradeFilter(tab.key)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-black border transition-all shrink-0 cursor-pointer ${
                gradeFilter === tab.key
                  ? 'bg-[#0A1128] text-[#FDE047] border-[#0A1128]'
                  : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* قائمة البطاقات التنافسية للمتاجر */}
      <div className="space-y-3">
        {filteredOffers.map((offer) => {
          const isSelected = offer.inventoryId === selectedOfferId;
          const qStyle = QUALITY_INFO[offer.qualityGrade];
          const activePrice =
            buyerMode === 'b2b' && offer.b2bPriceYer
              ? offer.b2bPriceYer
              : offer.sellingPriceYer;

          return (
            <div
              key={offer.inventoryId}
              onClick={() => onSelectOffer(offer)}
              className={`rounded-2xl border-2 p-4 transition-all cursor-pointer relative ${
                isSelected
                  ? 'border-[#0057FF] bg-blue-50/35 shadow-md shadow-blue-500/10'
                  : 'border-slate-200/80 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                {/* العمود الأيمن: بيانات المتجر والمصنّع */}
                <div className="space-y-2 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg border text-[11px] font-black ${qStyle.tagBg} ${qStyle.tagText}`}
                    >
                      {qStyle.label}
                    </span>
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-800 text-[11px] font-black">
                      {offer.manufacturerName} • {offer.countryOfManufacture}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-emerald-700">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      ضمان {offer.warrantyDays} يوم
                    </span>
                  </div>

                  {/* اسم المتجر وتقييمه */}
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="inline-flex items-center gap-1.5 text-[13.5px] font-black text-[#0F172A]">
                      <Store className="w-4 h-4 text-[#0057FF]" />
                      <span>{offer.storeName}</span>
                      {offer.isStoreVerified && (
                        <BadgeCheck className="w-4 h-4 text-[#0057FF]" />
                      )}
                    </div>

                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-[10.5px] font-black">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {offer.trustScore} ({offer.reviewsCount})
                    </span>

                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400">
                      <MapPin className="w-3 h-3" />
                      {offer.city}
                    </span>
                  </div>

                  {offer.sellerNotes && (
                    <p className="text-[11.5px] font-bold text-slate-500 leading-relaxed">
                      {offer.sellerNotes}
                    </p>
                  )}

                  {/* مؤشرات اللوجستيك */}
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-extrabold text-slate-600">
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-emerald-600" />
                      تجهيز خلال {offer.preparationTimeHours} ساعة
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Truck className="w-3.5 h-3.5 text-[#0057FF]" />
                      توصيل {offer.shippingFeeYer.toLocaleString()} ر.ي
                    </span>
                    <span className="text-slate-400">
                      المتوفر: <strong className="text-slate-700">{offer.availableQty}</strong>
                    </span>
                  </div>
                </div>

                {/* العمود الأيسر: السعر وزر الاختيار */}
                <div className="flex md:flex-col items-center md:items-end justify-between gap-2 pt-3 md:pt-0 border-t md:border-t-0 border-slate-100 shrink-0">
                  <div className="md:text-left">
                    <div className="flex items-baseline gap-1">
                      <span className="text-[20px] sm:text-[22px] font-black text-[#0F172A]">
                        {activePrice.toLocaleString()}
                      </span>
                      <span className="text-[11px] font-extrabold text-slate-500">
                        ر.ي
                      </span>
                    </div>

                    {/* إظهار سعر الورش بوضوح لتشجيع التجار والورش */}
                    {offer.b2bPriceYer && (
                      <span className="block text-[10.5px] font-extrabold text-indigo-700">
                        {buyerMode === 'b2b'
                          ? `سعر التجزئة: ${offer.sellingPriceYer.toLocaleString()} ر.ي`
                          : `للورش المعتمدة: ${offer.b2bPriceYer.toLocaleString()} ر.ي`}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectOffer(offer);
                    }}
                    className={`h-9 px-4 rounded-xl text-[12px] font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0057FF] text-white shadow-sm'
                        : 'bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-[#0057FF]'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    <span>{isSelected ? 'العرض المختار' : 'اختيار هذا العرض'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};