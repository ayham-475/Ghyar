'use client';

import React from 'react';
import Link from 'next/link';
import { CheckCircle2, Clock, Radio, Sparkles, X } from 'lucide-react';

interface RfqSubmittedModalProps {
  isOpen: boolean;
  onClose: () => void;
  rfqCode: string;
  matchedStoresCount: number;
  itemsCount: number;
}

export const RfqSubmittedModal = ({
  isOpen,
  onClose,
  rfqCode,
  matchedStoresCount,
  itemsCount,
}: RfqSubmittedModalProps) => {
  if (!isOpen) return null;

  return (
    <div
      dir="rtl"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white w-full max-w-md rounded-3xl shadow-2xl border border-slate-200 overflow-hidden"
      >
        <div className="bg-slate-900 text-white p-6 text-center relative space-y-2.5">
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="absolute top-4 left-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 text-emerald-400 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
          </div>

          <h3 className="text-lg font-black">تم اعتماد وبث طلب التسعير بنجاح!</h3>
          <p className="text-xs text-slate-300">
            وصل إشعار فوري إلى المتاجر المعتمدة المتخصصة بمركبتك
          </p>

          <div
            dir="ltr"
            className="inline-block px-4 py-1.5 rounded-xl bg-white/10 border border-white/15 font-mono text-sm font-black text-white"
          >
            {rfqCode}
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5 text-xs font-bold text-slate-700">
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Radio className="w-4 h-4 text-emerald-600" /> المتاجر المستلمة للطلب:
              </span>
              <span className="font-black text-slate-900">
                {matchedStoresCount} متجر معتمد
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-blue-600" /> عدد البنود المطلوبة:
              </span>
              <span className="font-black text-slate-900">{itemsCount} بنود</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-slate-500" /> متوسط وصول أول عرض:
              </span>
              <span className="font-black text-emerald-700">10 - 20 دقيقة</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs sm:text-sm font-bold cursor-pointer transition-colors"
            >
              إنشاء طلب جديد
            </button>
            <Link
              href="/"
              className="flex-1 h-11 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs sm:text-sm font-bold flex items-center justify-center transition-colors"
            >
              العودة للرئيسية
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};