'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Edit3 } from 'lucide-react';
import {
  CONDITION_OPTIONS,
  RequestedPartCondition,
  RfqPartDraftItem,
  RfqUploadedPhoto,
  RfqUrgencyLevel,
  YEMEN_RFQ_CITIES,
} from '../uiData';

interface RfqReviewStepProps {
  isWorkshop: boolean;
  requesterName: string;
  vehicleSummary: string;
  vinNumber: string;
  items: RfqPartDraftItem[];
  condition: RequestedPartCondition;
  urgency: RfqUrgencyLevel;
  cityId: string;
  district: string;
  photos: RfqUploadedPhoto[];
  onBackToEdit: () => void;
  onConfirmSubmit: () => void;
}

export const RfqReviewStep = ({
  isWorkshop,
  requesterName,
  vehicleSummary,
  vinNumber,
  items,
  condition,
  urgency,
  cityId,
  district,
  photos,
  onBackToEdit,
  onConfirmSubmit,
}: RfqReviewStepProps) => {
  const cityMeta =
    YEMEN_RFQ_CITIES.find((c) => c.id === cityId) ?? YEMEN_RFQ_CITIES[0];
  const conditionTitle =
    CONDITION_OPTIONS.find((c) => c.id === condition)?.title ?? '';

  return (
    <div dir="rtl" className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="p-5 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <h2 className="text-base sm:text-lg font-black text-slate-900">
              مراجعة بيانات الطلب قبل الاعتماد
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              تأكد من صحة بيانات المركبة والقطع المطلوبة قبل إرسال الطلب للمتاجر
            </p>
          </div>

          <button
            type="button"
            onClick={onBackToEdit}
            className="h-9 px-3.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <Edit3 className="w-3.5 h-3.5" />
            <span>تعديل البيانات</span>
          </button>
        </div>

        {/* بطاقة بيانات صاحب الطلب والمركبة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-400 block">
              {isWorkshop ? 'الورشة طالبة التسعير' : 'صاحب الطلب'}
            </span>
            <p className="text-sm font-black text-slate-900">{requesterName}</p>
            <p className="text-xs text-slate-600">
              {cityMeta.name} — {district}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 space-y-1.5">
            <span className="text-[11px] font-semibold text-slate-400 block">
              المركبة ورقم الهيكل (VIN)
            </span>
            <p className="text-sm font-black text-slate-900">{vehicleSummary}</p>
            <p
              dir="ltr"
              className="text-xs font-mono text-slate-600 text-right"
            >
              {vinNumber ? `VIN: ${vinNumber}` : 'لم يُدخل رقم الهيكل'}
            </p>
          </div>
        </div>

        {/* جدول / قائمة القطع المعتمدة */}
        <div className="space-y-2.5">
          <h3 className="text-xs font-black text-slate-700">
            القطع المطلوبة ({items.length}):
          </h3>

          <div className="rounded-xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {items.map((item, idx) => (
              <div
                key={item.id}
                className="p-3.5 bg-white flex flex-wrap items-center justify-between gap-2 text-xs"
              >
                <div className="space-y-0.5">
                  <p className="font-black text-slate-900 text-sm">
                    {isWorkshop ? `${idx + 1}. ` : ''}
                    {item.partName}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 text-slate-500">
                    {item.partNumber && (
                      <span dir="ltr" className="font-mono">
                        OEM: {item.partNumber}
                      </span>
                    )}
                    {item.notes && <span>• {item.notes}</span>}
                  </div>
                </div>

                <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-900 font-black">
                  الكمية: {item.quantity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* تفاصيل الحالة والأولوية والصور */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="text-slate-400 block mb-0.5">حالة القطعة</span>
            <span className="font-bold text-slate-900">{conditionTitle}</span>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">الأولوية</span>
            <span className="font-bold text-slate-900">
              {urgency === 'urgent' ? 'مستعجل (السيارة متوقفة)' : 'عادي'}
            </span>
          </div>
          <div>
            <span className="text-slate-400 block mb-0.5">نطاق التوجيه</span>
            <span className="font-bold text-slate-900">
              {cityMeta.matchedStores} متجر متخصص في {cityMeta.name}
            </span>
          </div>
        </div>

        {photos.length > 0 && (
          <div className="space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              الصور المرفقة ({photos.length}):
            </span>
            <div className="flex flex-wrap gap-2.5">
              {photos.map((p) => (
                <img
                  key={p.id}
                  src={p.previewUrl}
                  alt={p.name}
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* شريط الاعتماد وتأكيد الطلب */}
      <div className="px-5 sm:px-8 py-4 bg-slate-50 border-t border-slate-200 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBackToEdit}
          className="w-full sm:w-auto h-11 px-5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <ArrowRight className="w-4 h-4" />
          <span>السابق: تعديل البيانات</span>
        </button>

        <button
          type="button"
          onClick={onConfirmSubmit}
          className="w-full sm:w-auto h-11 px-8 rounded-xl bg-slate-900 hover:bg-blue-600 text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>اعتماد وتأكيد الطلب</span>
        </button>
      </div>
    </div>
  );
};