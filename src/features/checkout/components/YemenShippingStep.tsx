'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  FileText,
  MapPin,
  Navigation,
  Package,
  Phone,
  Store,
  Truck,
  User,
} from 'lucide-react';
import { YEMEN_GOVERNORATES } from '../data/yemenPaymentConfig';
import { DeliveryFormState, DeliveryMethod } from '../types';

interface YemenShippingStepProps {
  delivery: DeliveryFormState;
  onChange: (patch: Partial<DeliveryFormState>) => void;
  errors: Record<string, string>;
  onNextStep: () => void;
}

export const YemenShippingStep = ({
  delivery,
  onChange,
  errors,
  onNextStep,
}: YemenShippingStepProps) => {
  const selectedGov =
    YEMEN_GOVERNORATES.find((g) => g.id === delivery.governorateId) ??
    YEMEN_GOVERNORATES[0];

  const handleGovernorateChange = (govId: string) => {
    const gov = YEMEN_GOVERNORATES.find((g) => g.id === govId);
    onChange({
      governorateId: govId,
      district: gov?.districts[0] ?? '',
      method:
        delivery.method === 'store_pickup'
          ? 'store_pickup'
          : gov?.isMainHub
          ? 'city_courier'
          : 'intercity_cargo',
    });
  };

  return (
    <section
      dir="rtl"
      className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-7 shadow-sm space-y-6 animate-in fade-in duration-200"
    >
      <div className="flex items-center justify-between gap-3 border-b border-slate-100 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-[#0057FF] text-white flex items-center justify-center font-black shadow-md shadow-blue-500/20">
            1
          </span>
          <div>
            <h2 className="text-[17px] sm:text-[19px] font-black text-[#0F172A]">
              المرحلة الأولى: طريقة الاستلام وعنوان التوصيل
            </h2>
            <p className="text-[12px] font-bold text-slate-500">
              حدد طريقة الاستلام وأدخل بيانات المستلم للانتقال إلى خطوة الدفع
            </p>
          </div>
        </div>
        <span className="hidden sm:inline-block px-3 py-1 rounded-xl bg-blue-50 text-[#0057FF] text-xs font-black">
          الخطوة 1 من 3
        </span>
      </div>

      {/* طرق الاستلام الثلاث */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {[
          {
            id: 'city_courier' as DeliveryMethod,
            title: 'مندوب داخل المدينة',
            desc: 'توصيل لباب المنزل أو الورشة',
            badge: 'سريع',
            icon: Truck,
          },
          {
            id: 'intercity_cargo' as DeliveryMethod,
            title: 'شحن مكاتب النقل',
            desc: 'شحن مؤمّن بين المحافظات',
            badge: 'كل المحافظات',
            icon: Package,
          },
          {
            id: 'store_pickup' as DeliveryMethod,
            title: 'استلام مباشر من المتجر',
            desc: 'تجهيز فوري بدون رسوم شحن',
            badge: 'مجاني 0 ر.ي',
            icon: Store,
          },
        ].map((opt) => {
          const Icon = opt.icon;
          const active = delivery.method === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChange({ method: opt.id })}
              className={`p-4 rounded-2xl border-2 text-right transition-all cursor-pointer ${
                active
                  ? 'border-[#0057FF] bg-blue-50/50 shadow-2xs'
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <Icon
                  className={`w-5 h-5 ${
                    opt.id === 'store_pickup'
                      ? 'text-emerald-600'
                      : 'text-[#0057FF]'
                  }`}
                />
                <span className="text-[10.5px] font-black px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                  {opt.badge}
                </span>
              </div>
              <p className="text-[13.5px] font-black text-[#0F172A]">
                {opt.title}
              </p>
              <p className="text-[11px] font-bold text-slate-500 mt-0.5">
                {opt.desc}
              </p>
            </button>
          );
        })}
      </div>

      {/* بيانات المستلم والهواتف */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="text-[12px] font-extrabold text-slate-700 flex items-center gap-1.5 mb-1.5">
            <User className="w-3.5 h-3.5 text-slate-400" />
            <span>اسم المستلم أو الورشة *</span>
          </label>
          <input
            type="text"
            value={delivery.recipientName}
            onChange={(e) => onChange({ recipientName: e.target.value })}
            placeholder="مثال: معاذ البعري / ورشة الأمل"
            className={`w-full h-11 px-3.5 rounded-xl border bg-slate-50 focus:bg-white outline-none text-[13px] font-bold ${
              errors.recipientName
                ? 'border-rose-400 focus:border-rose-500'
                : 'border-slate-200 focus:border-[#0057FF]'
            }`}
          />
          {errors.recipientName && (
            <p className="text-[11px] font-bold text-rose-600 mt-1">
              {errors.recipientName}
            </p>
          )}
        </div>

        <div>
          <label className="text-[12px] font-extrabold text-slate-700 flex items-center gap-1.5 mb-1.5">
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
            <span>رقم الجوال الأساسي *</span>
          </label>
          <input
            type="tel"
            dir="ltr"
            maxLength={9}
            value={delivery.primaryPhone}
            onChange={(e) =>
              onChange({ primaryPhone: e.target.value.replace(/\D/g, '') })
            }
            placeholder="77XXXXXXX"
            className={`w-full h-11 px-3.5 rounded-xl border bg-slate-50 focus:bg-white outline-none text-[13.5px] font-black font-mono text-right ${
              errors.primaryPhone
                ? 'border-rose-400 focus:border-rose-500'
                : 'border-slate-200 focus:border-[#0057FF]'
            }`}
          />
          {errors.primaryPhone && (
            <p className="text-[11px] font-bold text-rose-600 mt-1">
              {errors.primaryPhone}
            </p>
          )}
        </div>

        <div>
          <label className="text-[12px] font-extrabold text-slate-700 flex items-center gap-1.5 mb-1.5">
            <Phone className="w-3.5 h-3.5 text-slate-400" />
            <span>رقم احتياطي (شبكة أخرى)</span>
          </label>
          <input
            type="tel"
            dir="ltr"
            maxLength={9}
            value={delivery.backupPhone}
            onChange={(e) =>
              onChange({ backupPhone: e.target.value.replace(/\D/g, '') })
            }
            placeholder="71 / 73 / 78XXXXXXX"
            className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0057FF] outline-none text-[13.5px] font-black font-mono text-right"
          />
        </div>
      </div>

      {/* المحافظة + المديرية + أقرب معلم */}
      {delivery.method !== 'store_pickup' ? (
        <div className="space-y-4 pt-3 border-t border-slate-100">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[12px] font-extrabold text-slate-700 flex items-center gap-1.5 mb-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#0057FF]" />
                <span>المحافظة *</span>
              </label>
              <select
                value={delivery.governorateId}
                onChange={(e) => handleGovernorateChange(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-extrabold cursor-pointer"
              >
                {YEMEN_GOVERNORATES.map((g) => (
                  <option key={g.id} value={g.id}>
                    {g.nameAr}
                  </option>
                ))}
              </select>
              <p className="text-[11px] font-bold text-emerald-700 mt-1">
                {selectedGov.etaText}
              </p>
            </div>

            <div>
              <label className="text-[12px] font-extrabold text-slate-700 flex items-center gap-1.5 mb-1.5">
                <Navigation className="w-3.5 h-3.5 text-[#0057FF]" />
                <span>المديرية / الحي *</span>
              </label>
              <select
                value={delivery.district}
                onChange={(e) => onChange({ district: e.target.value })}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0057FF] outline-none text-[13px] font-extrabold cursor-pointer"
              >
                {selectedGov.districts.map((dist) => (
                  <option key={dist} value={dist}>
                    {dist}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="text-[12px] font-extrabold text-slate-700 block mb-1.5">
              أقرب معلم بارز أو اسم الشارع (أساسي لوصول المندوب) *
            </label>
            <input
              type="text"
              value={delivery.nearestLandmark}
              onChange={(e) => onChange({ nearestLandmark: e.target.value })}
              placeholder="مثال: جولة المصباحي - جوار صيدلية الحياة - بوابة الورشة"
              className={`w-full h-11 px-3.5 rounded-xl border bg-slate-50 focus:bg-white outline-none text-[13px] font-bold ${
                errors.nearestLandmark
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-[#0057FF]'
              }`}
            />
            {errors.nearestLandmark && (
              <p className="text-[11px] font-bold text-rose-600 mt-1">
                {errors.nearestLandmark}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-[12.5px] font-bold text-emerald-900">
          سيصدر لك <strong>كود استلام سري (PIN)</strong> ورقم الفاتورة فور
          التأكيد لاستلام قطعك مباشرة من فرع المتجر مجاناً.
        </div>
      )}

      <div>
        <label className="text-[12px] font-extrabold text-slate-700 flex items-center gap-1.5 mb-1.5">
          <FileText className="w-3.5 h-3.5 text-slate-400" />
          <span>ملاحظات إضافية للمندوب أو المتجر (اختياري)</span>
        </label>
        <input
          type="text"
          value={delivery.notes}
          onChange={(e) => onChange({ notes: e.target.value })}
          placeholder="مثال: الاتصال قبل الوصول بـ 15 دقيقة / تسليم الفاتورة للمحاسب"
          className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold"
        />
      </div>

      {/* أزرار التنقل أسفل المرحلة الأولى */}
      <div className="pt-4 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <Link
          href="/cart"
          className="w-full sm:w-auto h-12 px-5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-black text-xs sm:text-sm inline-flex items-center justify-center gap-2 transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          <span>العودة إلى السلة</span>
        </Link>

        <button
          type="button"
          onClick={onNextStep}
          className="w-full sm:w-auto h-12 px-7 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 active:scale-[0.99] transition-all cursor-pointer"
        >
          <span>حفظ المتابعة إلى وسيلة الدفع</span>
          <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </section>
  );
};