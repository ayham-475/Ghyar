'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Clock,
  CreditCard,
  FileCheck2,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { BuyerMode } from '../types';

export type CheckoutWizardStep = 1 | 2 | 3;

interface CheckoutHeaderBarProps {
  currentStep: CheckoutWizardStep;
  maxUnlockedStep: CheckoutWizardStep;
  onStepSelect: (step: CheckoutWizardStep) => void;
  expiresAtIso: string | null;
  itemsCount: number;
  storesCount: number;
  buyerMode: BuyerMode;
}

const WIZARD_STEPS: Array<{
  id: CheckoutWizardStep;
  label: string;
  subLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: 1,
    label: '1. الاستلام والعنوان',
    subLabel: 'بيانات المستلم والموقع',
    icon: MapPin,
  },
  {
    id: 2,
    label: '2. وسيلة الدفع',
    subLabel: 'المحافظ، الكريمي، أو نقداً',
    icon: CreditCard,
  },
  {
    id: 3,
    label: '3. المراجعة والتأكيد',
    subLabel: 'اعتماد الفاتورة النهائية',
    icon: FileCheck2,
  },
];

export const CheckoutHeaderBar = ({
  currentStep,
  maxUnlockedStep,
  onStepSelect,
  expiresAtIso,
  itemsCount,
  storesCount,
  buyerMode,
}: CheckoutHeaderBarProps) => {
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);

  useEffect(() => {
    if (!expiresAtIso) return;
    const target = new Date(expiresAtIso).getTime();
    const tick = () =>
      setSecondsLeft(Math.max(0, Math.floor((target - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [expiresAtIso]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const isUrgent = secondsLeft < 180;

  return (
    <header
      dir="rtl"
      className="bg-gradient-to-l from-[#0A1128] via-[#0D1B3E] to-[#051C2C] text-white rounded-3xl p-5 sm:p-6 shadow-xl border border-white/10 relative overflow-hidden"
    >
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-[#0057FF]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <Link
            href="/cart"
            aria-label="العودة للسلة"
            className="w-11 h-11 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center shrink-0 transition-colors"
          >
            <ArrowRight className="w-5 h-5" />
          </Link>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-[19px] sm:text-[23px] font-black tracking-tight">
                إتمام الطلب والدفع الآمن
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-[#FDE047] text-[11px] font-black">
                {itemsCount} قطع • {storesCount} متاجر
              </span>
              {buyerMode === 'b2b' && (
                <span className="px-2.5 py-0.5 rounded-full bg-[#FDE047] text-[#0A1128] text-[10.5px] font-black">
                  حساب ورشة (B2B)
                </span>
              )}
            </div>
            <p className="text-[11.5px] sm:text-[12.5px] font-bold text-slate-300 mt-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                أكمل الخطوات الثلاث بالترتيب لتأكيد حجز القطع وإصدار فاتورتك
                الموحدة
              </span>
            </p>
          </div>
        </div>

        <div
          className={`flex items-center gap-3 px-4 py-2.5 rounded-2xl border self-start lg:self-auto ${
            isUrgent
              ? 'bg-rose-500/20 border-rose-400/50 text-rose-100'
              : 'bg-white/10 border-white/15'
          }`}
        >
          <Clock
            className={`w-5 h-5 shrink-0 ${
              isUrgent ? 'text-rose-300 animate-pulse' : 'text-[#FDE047]'
            }`}
          />
          <div>
            <span className="block text-[10px] font-bold text-slate-300">
              حجز القطع الحصري في المستودع
            </span>
            <span
              dir="ltr"
              className="text-[16px] font-black font-mono tracking-wider text-[#FDE047]"
            >
              {mins}:{secs}
            </span>
          </div>
        </div>
      </div>

      {/* شريط المراحل التفاعلي (3 خطوات محكومة) */}
      <div className="relative z-10 mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {WIZARD_STEPS.map((step) => {
          const Icon = step.icon;
          const isCompleted = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          const isUnlocked = step.id <= maxUnlockedStep;

          return (
            <button
              key={step.id}
              type="button"
              disabled={!isUnlocked}
              onClick={() => isUnlocked && onStepSelect(step.id)}
              className={`flex items-center gap-3 p-3 rounded-2xl border text-right transition-all ${
                isCurrent
                  ? 'bg-[#0057FF] border-blue-400 text-white shadow-lg shadow-blue-600/30'
                  : isCompleted
                  ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-100 hover:bg-emerald-500/25 cursor-pointer'
                  : 'bg-white/5 border-white/10 text-slate-400 opacity-65 cursor-not-allowed'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-black text-xs ${
                  isCurrent
                    ? 'bg-white text-[#0057FF]'
                    : isCompleted
                    ? 'bg-emerald-500 text-white'
                    : 'bg-white/10 text-slate-400'
                }`}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </span>

              <div className="min-w-0">
                <p className="text-[12.5px] font-black truncate">{step.label}</p>
                <p
                  className={`text-[10.5px] font-bold truncate ${
                    isCurrent
                      ? 'text-blue-100'
                      : isCompleted
                      ? 'text-emerald-300'
                      : 'text-slate-400'
                  }`}
                >
                  {isCompleted ? 'مكتملة — اضغط للتعديل' : step.subLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </header>
  );
};