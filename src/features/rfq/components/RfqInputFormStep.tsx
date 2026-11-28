'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Camera,
  Check,
  ImagePlus,
  Minus,
  Plus,
  Trash2,
} from 'lucide-react';
import {
  CAR_BRANDS_LIST,
  CONDITION_OPTIONS,
  MODELS_BY_BRAND,
  RequestedPartCondition,
  RfqPartDraftItem,
  RfqUploadedPhoto,
  RfqUrgencyLevel,
  SavedVehicleOption,
  VehicleInputSource,
  YEMEN_RFQ_CITIES,
} from '../uiData';

interface RfqInputFormStepProps {
  isWorkshop: boolean;
  savedVehicles: SavedVehicleOption[];
  vehicleSource: VehicleInputSource;
  onVehicleSourceChange: (src: VehicleInputSource) => void;
  selectedSavedId: string;
  onSelectSavedId: (id: string) => void;
  brand: string;
  onBrandChange: (b: string) => void;
  model: string;
  onModelChange: (m: string) => void;
  year: string;
  onYearChange: (y: string) => void;
  engine: string;
  onEngineChange: (e: string) => void;
  vinNumber: string;
  onVinChange: (v: string) => void;
  items: RfqPartDraftItem[];
  onAddItem: () => void;
  onRemoveItem: (id: string) => void;
  onUpdateItem: (id: string, patch: Partial<RfqPartDraftItem>) => void;
  condition: RequestedPartCondition;
  onConditionChange: (c: RequestedPartCondition) => void;
  urgency: RfqUrgencyLevel;
  onUrgencyChange: (u: RfqUrgencyLevel) => void;
  cityId: string;
  onCityChange: (id: string) => void;
  district: string;
  onDistrictChange: (d: string) => void;
  photos: RfqUploadedPhoto[];
  onAddPhotos: (files: FileList | null) => void;
  onRemovePhoto: (id: string) => void;
  errors: Record<string, string>;
  onProceedToReview: () => void;
}

const YEARS_LIST = Array.from({ length: 27 }, (_, i) => String(2026 - i));

export const RfqInputFormStep = ({
  isWorkshop,
  savedVehicles,
  vehicleSource,
  onVehicleSourceChange,
  selectedSavedId,
  onSelectSavedId,
  brand,
  onBrandChange,
  model,
  onModelChange,
  year,
  onYearChange,
  engine,
  onEngineChange,
  vinNumber,
  onVinChange,
  items,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
  condition,
  onConditionChange,
  urgency,
  onUrgencyChange,
  cityId,
  onCityChange,
  district,
  onDistrictChange,
  photos,
  onAddPhotos,
  onRemovePhoto,
  errors,
  onProceedToReview,
}: RfqInputFormStepProps) => {
  const availableModels = MODELS_BY_BRAND[brand] ?? ['أخرى'];
  const activeCity =
    YEMEN_RFQ_CITIES.find((c) => c.id === cityId) ?? YEMEN_RFQ_CITIES[0];

  return (
    <div dir="rtl" className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="p-5 sm:p-8 space-y-8">
        {/* ==================== أولاً: بيانات المركبة ورقم الهيكل ==================== */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-black text-slate-900">
                1. بيانات المركبة ورقم الهيكل (VIN)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isWorkshop
                  ? 'اختر مركبة من قائمة الورشة أو أدخل بياناتها يدوياً'
                  : 'اختر سيارتك المحفوظة أو حدد بيانات المركبة يدوياً'}
              </p>
            </div>

            <div className="inline-flex rounded-xl bg-slate-100 p-1 border border-slate-200/80">
              <button
                type="button"
                onClick={() => onVehicleSourceChange('garage')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  vehicleSource === 'garage'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {isWorkshop ? 'مركبات الورشة' : 'سياراتي المحفوظة'}
              </button>
              <button
                type="button"
                onClick={() => onVehicleSourceChange('manual')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                  vehicleSource === 'manual'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                إدخال يدوي
              </button>
            </div>
          </div>

          {vehicleSource === 'garage' ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {savedVehicles.map((veh) => {
                const selected = selectedSavedId === veh.id;
                return (
                  <button
                    key={veh.id}
                    type="button"
                    onClick={() => {
                      onSelectSavedId(veh.id);
                      onVinChange(veh.vin);
                    }}
                    className={`p-3.5 rounded-xl border text-right transition-all cursor-pointer space-y-1.5 ${
                      selected
                        ? 'border-blue-600 bg-blue-50/30 ring-1 ring-blue-600'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-slate-500">
                        {veh.label}
                      </span>
                      {selected && (
                        <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-[13px] font-black text-slate-900">
                      {veh.title}
                    </p>
                    <p
                      dir="ltr"
                      className="text-[11px] font-mono text-slate-500 text-right truncate"
                    >
                      VIN: {veh.vin}
                    </p>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  الشركة المصنعة *
                </label>
                <select
                  value={brand}
                  onChange={(e) => {
                    const nextBrand = e.target.value;
                    onBrandChange(nextBrand);
                    onModelChange(MODELS_BY_BRAND[nextBrand]?.[0] ?? 'أخرى');
                  }}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs font-bold text-slate-900 cursor-pointer"
                >
                  {CAR_BRANDS_LIST.map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  الموديل *
                </label>
                <select
                  value={model}
                  onChange={(e) => onModelChange(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs font-bold text-slate-900 cursor-pointer"
                >
                  {availableModels.map((m) => (
                    <option key={m} value={m}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  سنة الصنع *
                </label>
                <select
                  value={year}
                  onChange={(e) => onYearChange(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs font-bold text-slate-900 cursor-pointer"
                >
                  {YEARS_LIST.map((y) => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1.5">
                  المحرك / الفئة (اختياري)
                </label>
                <input
                  type="text"
                  value={engine}
                  onChange={(e) => onEngineChange(e.target.value)}
                  placeholder="مثال: 2.5L 4 سلندر"
                  className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs text-slate-900"
                />
              </div>
            </div>
          )}

          {/* حقل رقم الهيكل VIN */}
          <div className="pt-1">
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-700">
                رقم الهيكل / الشاصي (VIN - 17 خانة){' '}
                {isWorkshop ? '*' : '(اختياري — يضمن التوافق)'}
              </label>
              <span className="text-[11px] font-mono text-slate-400">
                {vinNumber.length} / 17
              </span>
            </div>
            <input
              type="text"
              dir="ltr"
              maxLength={17}
              value={vinNumber}
              onChange={(e) =>
                onVinChange(
                  e.target.value.toUpperCase().replace(/[^A-HJ-NPR-Z0-9]/g, '')
                )
              }
              placeholder="JTDBR32E880194821"
              className={`w-full h-10 px-3.5 rounded-xl border bg-slate-50/60 focus:bg-white outline-none font-mono text-sm font-bold tracking-wider text-right uppercase ${
                errors.vinNumber
                  ? 'border-rose-400 focus:border-rose-500'
                  : 'border-slate-200 focus:border-blue-600'
              }`}
            />
            {errors.vinNumber && (
              <p className="text-[11px] font-bold text-rose-600 mt-1">
                {errors.vinNumber}
              </p>
            )}
          </div>
        </section>

        {/* ==================== ثانياً: تفاصيل القطعة أو قائمة قطع الورشة ==================== */}
        <section className="space-y-4 pt-6 border-t border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-base font-black text-slate-900">
                {isWorkshop
                  ? `2. قائمة القطع المطلوبة للورشة (${items.length})`
                  : '2. بيانات القطعة المطلوبة'}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isWorkshop
                  ? 'أضف جميع القطع المطلوبة لهذه المركبة في طلب تسعير واحد'
                  : 'أدخل اسم القطعة المطلوبة ورقمها أو مواصفاتها إن وجدت'}
              </p>
            </div>

            {isWorkshop && (
              <button
                type="button"
                onClick={onAddItem}
                className="h-9 px-3.5 rounded-xl border border-slate-300 hover:border-slate-900 bg-white text-slate-900 text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>إضافة قطعة للقائمة</span>
              </button>
            )}
          </div>

          <div className="space-y-3.5">
            {items.map((item, index) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50/40 space-y-3"
              >
                {isWorkshop && (
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200/60">
                    <span className="text-xs font-bold text-slate-700">
                      قطعة #{index + 1}
                    </span>
                    {items.length > 1 && (
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        className="text-xs font-bold text-rose-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>حذف</span>
                      </button>
                    )}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      اسم القطعة المطلوبة *
                    </label>
                    <input
                      type="text"
                      value={item.partName}
                      onChange={(e) =>
                        onUpdateItem(item.id, { partName: e.target.value })
                      }
                      placeholder="مثال: شمعة أمامية يمين / طرمبة ماء / صدام أمامي"
                      className={`w-full h-10 px-3.5 rounded-xl border bg-white outline-none text-sm font-bold text-slate-900 ${
                        errors[`partName_${item.id}`]
                          ? 'border-rose-400 focus:border-rose-500'
                          : 'border-slate-200 focus:border-blue-600'
                      }`}
                    />
                    {errors[`partName_${item.id}`] && (
                      <p className="text-[11px] font-bold text-rose-600 mt-1">
                        {errors[`partName_${item.id}`]}
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-4">
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      رقم القطعة OEM (اختياري)
                    </label>
                    <input
                      type="text"
                      dir="ltr"
                      value={item.partNumber}
                      onChange={(e) =>
                        onUpdateItem(item.id, { partNumber: e.target.value })
                      }
                      placeholder="81110-02M70"
                      className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none font-mono text-sm text-slate-900 text-right"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="text-xs font-bold text-slate-700 block mb-1.5">
                      الكمية
                    </label>
                    <div className="flex items-center h-10 rounded-xl border border-slate-200 bg-white px-1">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateItem(item.id, {
                            quantity: Math.max(1, item.quantity - 1),
                          })
                        }
                        className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-600 cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="flex-1 text-center text-sm font-black text-slate-900">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateItem(item.id, { quantity: item.quantity + 1 })
                        }
                        className="w-7 h-7 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-900 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <input
                    type="text"
                    value={item.notes}
                    onChange={(e) =>
                      onUpdateItem(item.id, { notes: e.target.value })
                    }
                    placeholder="ملاحظات إضافية (جهة السائق، لون القطعة، نوع الفيشة...)"
                    className="w-full h-9 px-3.5 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs text-slate-700"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== ثالثاً: الحالة والموقع والصور ==================== */}
        <section className="space-y-5 pt-6 border-t border-slate-100">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-base font-black text-slate-900">
              3. حالة القطعة، الموقع، والصور المرفقة
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              تساعد هذه الخيارات في توجيه طلبك للمتاجر المناسبة في مدينتك
            </p>
          </div>

          {/* الحالة المطلوبة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONDITION_OPTIONS.map((opt) => {
              const selected = condition === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onConditionChange(opt.id)}
                  className={`p-3.5 rounded-xl border text-right transition-all cursor-pointer flex items-start justify-between gap-2 ${
                    selected
                      ? 'border-blue-600 bg-blue-50/30 ring-1 ring-blue-600'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div>
                    <p className="text-xs sm:text-[13px] font-black text-slate-900">
                      {opt.title}
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      {opt.description}
                    </p>
                  </div>
                  {selected && (
                    <span className="w-4 h-4 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* الأولوية والمحافظة والحي */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                أولوية الطلب
              </label>
              <select
                value={urgency}
                onChange={(e) =>
                  onUrgencyChange(e.target.value as RfqUrgencyLevel)
                }
                className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs font-bold text-slate-900 cursor-pointer"
              >
                <option value="normal">عادي (خلال 24 ساعة)</option>
                <option value="urgent">مستعجل (السيارة متوقفة)</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                المحافظة *
              </label>
              <select
                value={cityId}
                onChange={(e) => {
                  const id = e.target.value;
                  onCityChange(id);
                  const found = YEMEN_RFQ_CITIES.find((c) => c.id === id);
                  onDistrictChange(found?.districts[0] ?? '');
                }}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs font-bold text-slate-900 cursor-pointer"
              >
                {YEMEN_RFQ_CITIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-700 block mb-1.5">
                المديرية / الحي *
              </label>
              <select
                value={district}
                onChange={(e) => onDistrictChange(e.target.value)}
                className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white focus:border-blue-600 outline-none text-xs font-bold text-slate-900 cursor-pointer"
              >
                {activeCity.districts.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* الصور المرفقة */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-slate-400" />
                <span>صور توضيحية (اختياري — بحد أقصى 5 صور)</span>
              </label>
              <span className="text-[11px] text-slate-400">
                {photos.length} / 5
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
              {photos.map((photo) => (
                <div
                  key={photo.id}
                  className="relative aspect-square rounded-xl border border-slate-200 overflow-hidden bg-slate-50"
                >
                  <img
                    src={photo.previewUrl}
                    alt={photo.name}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => onRemovePhoto(photo.id)}
                    aria-label="حذف الصورة"
                    className="absolute top-1.5 left-1.5 w-6 h-6 rounded-md bg-slate-900/80 text-white flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}

              {photos.length < 5 && (
                <label className="aspect-square rounded-xl border border-dashed border-slate-300 hover:border-blue-600 bg-slate-50/60 hover:bg-blue-50/20 flex flex-col items-center justify-center gap-1 text-center p-2 cursor-pointer transition-colors">
                  <ImagePlus className="w-5 h-5 text-slate-400" />
                  <span className="text-[11px] font-bold text-slate-600">
                    إرفاق صورة
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    onChange={(e) => onAddPhotos(e.target.files)}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </section>
      </div>

      {/* شريط الإجراءات السفلي للانتقال للواجهة الثانية */}
      <div className="px-5 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <Link
          href="/"
          className="w-full sm:w-auto h-11 px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center justify-center transition-colors"
        >
          إلغاء
        </Link>

        <button
          type="button"
          onClick={onProceedToReview}
          className="w-full sm:w-auto h-11 px-7 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <span>التالي: مراجعة البيانات</span>
          <ArrowLeft className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};