import React from 'react';
import { AlertCircle } from 'lucide-react';

interface LowStockBannerProps {
  count: number;
}

export const LowStockBanner = ({ count }: LowStockBannerProps) => {
  return (
    <div
      className="bg-[#FFF5F5] border border-red-200/80 rounded-2xl p-4 flex items-center justify-start gap-4"
      dir="rtl"
    >
      <div className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center shrink-0 shadow-xs">
        <AlertCircle className="w-5 h-5 text-white stroke-[2.5]" />
      </div>
      <div className="text-right">
        <h3 className="text-[14px] font-black text-red-700">
          تنبيه: لديك {count} أصناف وصلت إلى الحد الأدنى أو نفدت تماماً من المستودع الرئيسي
        </h3>
        <p className="text-[12px] font-bold text-red-600/90 mt-0.5">
          يرجى تغذية المخزون لضمان استمرار ظهور هذه القطع للعملاء في نتائج البحث ومقارنة العروض.
        </p>
      </div>
    </div>
  );
};



