'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface AddProductStepperProps {
  currentStep: number;
}

const STEPS = [
  { id: 1, label: 'بيانات الصنف والتسعير والمخزون' },
  { id: 2, label: 'اختيار الصورة القياسية، المعاينة النهائية، وطباعة الملصق المخزني' },
];

export const AddProductStepper = ({ currentStep }: AddProductStepperProps) => {
  return (
    <div className="flex items-center justify-between bg-white border border-slate-200 rounded-xl p-2 mb-6 shadow-sm" dir="rtl">
      {STEPS.map((step, index) => {
        const isActive = step.id === currentStep;
        const isCompleted = step.id < currentStep;

        return (
          <React.Fragment key={step.id}>
            <div
              className={`flex items-center gap-3 px-4 py-3 rounded-lg flex-1 justify-center transition-all ${
                isActive
                  ? 'bg-blue-50/80 text-[#0057FF] border border-blue-200'
                  : isCompleted
                  ? 'text-[#059669]' // اللون الأخضر للخطوة المكتملة
                  : 'text-slate-400'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[12px] font-black ${
                  isActive
                    ? 'bg-[#0057FF] text-white'
                    : isCompleted
                    ? 'bg-[#059669] text-white' // خلفية خضراء مع صح
                    : 'bg-slate-100 text-slate-400'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4 stroke-[3]" /> : step.id}
              </div>
              <span className="text-[13px] font-black">{step.label}</span>
            </div>
            {index < STEPS.length - 1 && (
              <div className="w-px h-8 bg-slate-200 mx-2" />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};