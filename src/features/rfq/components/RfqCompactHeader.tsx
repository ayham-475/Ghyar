'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';

export type RfqWizardStep = 1 | 2;

interface RfqCompactHeaderProps {
  isWorkshop: boolean;
  currentStep: RfqWizardStep;
}

export const RfqCompactHeader = ({
  isWorkshop,
  currentStep,
}: RfqCompactHeaderProps) => {
  const pageTitle = isWorkshop
    ? 'طلب تسعير قطع للورشة'
    : 'طلب قطعة مخصصة';

  return (
    <header
      dir="rtl"
      className="bg-white border-b border-slate-200 sticky top-0 z-30"
    >
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* اليمين: زر العودة + العنوان */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/"
            aria-label="العودة"
            className="w-9 h-9 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowRight className="w-4 h-4" />
          </Link>

          <h1 className="text-base sm:text-lg font-black text-slate-900 truncate">
            {pageTitle}
          </h1>
        </div>

        {/* اليسار: مؤشر الخطوتين فقط */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* الخطوة 1 */}
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center transition-colors ${
                currentStep === 1
                  ? 'bg-slate-900 text-white'
                  : 'bg-blue-600 text-white'
              }`}
            >
              {currentStep > 1 ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : '1'}
            </span>
            <span
              className={`text-xs font-bold hidden sm:inline ${
                currentStep === 1 ? 'text-slate-900' : 'text-slate-500'
              }`}
            >
              بيانات الطلب
            </span>
          </div>

          <div
            className={`w-6 sm:w-10 h-px ${
              currentStep === 2 ? 'bg-blue-600' : 'bg-slate-200'
            }`}
          />

          {/* الخطوة 2 */}
          <div className="flex items-center gap-2">
            <span
              className={`w-6 h-6 rounded-full text-xs font-black flex items-center justify-center transition-colors ${
                currentStep === 2
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-400 border border-slate-200'
              }`}
            >
              2
            </span>
            <span
              className={`text-xs font-bold hidden sm:inline ${
                currentStep === 2 ? 'text-slate-900' : 'text-slate-400'
              }`}
            >
              المراجعة والاعتماد
            </span>
          </div>
        </div>
      </div>
    </header>
  );
};