import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, Info } from 'lucide-react';

interface VinVerificationBoxProps {
  vin: string;
  onVinChange: (val: string) => void;
}

export const VinVerificationBox: React.FC<VinVerificationBoxProps> = ({ vin, onVinChange }) => {
  const [isConfirmed, setIsConfirmed] = useState(false);

  return (
    <div className="bg-gradient-to-l from-[#09111E] to-[#0B132B] text-white rounded-2xl p-5 mb-6 shadow-md border border-slate-800">
      <div className="flex items-start gap-3.5">
        <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 shrink-0 mt-0.5">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white">
              فحص التوافق برقم الهيكل (VIN) <span className="text-xs font-normal text-amber-400 mr-1">(موصى به)</span>
            </h3>
          </div>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            أدخل رقم الهيكل المكون من 17 خانة ليقوم فريقنا الفني ومطابقة النظام بالتأكد من تطابق القطع بنسبة 100% مع سيارتك قبل الشحن.
          </p>

          <div className="mt-3.5 flex flex-col sm:flex-row gap-2.5">
            <input
              type="text"
              maxLength={17}
              value={vin}
              onChange={(e) => {
                onVinChange(e.target.value.toUpperCase());
                setIsConfirmed(false);
              }}
              placeholder="مثال: JTDKN3DU5A0123456"
              dir="ltr"
              className="flex-1 bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-sm font-mono tracking-wider text-white placeholder:text-slate-400 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
            />
            <button
              type="button"
              onClick={() => vin.length === 17 && setIsConfirmed(true)}
              disabled={vin.length !== 17}
              className="px-5 py-2.5 rounded-xl font-bold text-sm bg-amber-500 hover:bg-amber-400 text-slate-950 disabled:opacity-40 disabled:cursor-not-allowed transition-colors shrink-0"
            >
              تثبيت الرقم
            </button>
          </div>

          {isConfirmed && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-400 mt-2.5 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              تم إرفاق رقم الهيكل بالطلب؛ سيتم مراجعة التوافق مجاناً قبل التجهيز.
            </div>
          )}
          {!isConfirmed && vin.length > 0 && vin.length < 17 && (
            <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-2">
              <Info className="w-3.5 h-3.5" />
              متبقي {17 - vin.length} خانة لإكمال رقم الهيكل.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};