import React from 'react';
import { Check } from 'lucide-react';

interface StepperProps {
  currentStep: number;
}

const STEPS = [
  { id: 1, label: 'تفاصيل التسجيل' },
  { id: 2, label: 'معلومات المتجر' },
  { id: 3, label: 'التوصيل والعمل' },
  { id: 4, label: 'التحقق والوثائق' },
];

export const RegistrationStepper = ({ currentStep }: StepperProps) => {
  return (
    <div className="relative flex justify-between items-center mb-10 max-w-md mx-auto" dir="rtl">
      {/* الخط الخلفي الرمادي */}
      <div className="absolute top-5 left-[10%] right-[10%] h-[2px] bg-slate-200 z-0"></div>
      
      {/* الخط الأزرق (التقدم) */}
      <div 
        className="absolute top-5 right-[10%] h-[2px] bg-[#0057FF] z-0 transition-all duration-300"
        style={{ width: `${((currentStep - 1) / (STEPS.length - 1)) * 80}%` }}
      ></div>

      {STEPS.map((step) => {
        const isCompleted = step.id < currentStep;
        const isActive = step.id === currentStep;

        return (
          <div key={step.id} className="relative z-10 flex flex-col items-center gap-2">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-[15px] font-black transition-all duration-300 ${
              isCompleted 
                ? 'bg-[#0057FF] text-white border-none' // خطوة مكتملة (أزرق مع علامة صح)
                : isActive 
                  ? 'bg-[#0057FF] text-white ring-4 ring-blue-100 border-none' // خطوة حالية (أزرق مع هالة)
                  : 'bg-white text-slate-400 border-[2px] border-slate-200' // خطوة قادمة (رمادي)
            }`}>
              {isCompleted ? <Check className="w-5 h-5 stroke-[3]" /> : step.id}
            </div>
            <span className={`text-[11px] font-extrabold ${
              isActive || isCompleted ? 'text-[#0057FF]' : 'text-slate-400'
            }`}>
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};