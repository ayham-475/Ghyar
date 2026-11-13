import React, { useState } from 'react';
import { Tag, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';

interface OrderSummaryProps {
  subtotal: number;
  shippingTotal: number;
  vatRate?: number; // 0.15 افتراضياً
  onCheckout: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  subtotal,
  shippingTotal,
  vatRate = 0.15,
  onCheckout,
}) => {
  const [coupon, setCoupon] = useState('');
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (coupon.trim().toUpperCase() === 'GHYAR10') {
      setDiscount(subtotal * 0.1);
      setCouponApplied(true);
    }
  };

  const taxableAmount = Math.max(0, subtotal - discount);
  const vatAmount = taxableAmount * vatRate;
  const grandTotal = taxableAmount + vatAmount + shippingTotal;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm sticky top-6">
      <h3 className="text-lg font-black text-slate-900 mb-5 pb-3 border-b border-slate-100">
        ملخص الطلب
      </h3>

      {/* كود الخصم */}
      <form onSubmit={handleApplyCoupon} className="mb-6">
        <label className="block text-xs font-bold text-slate-700 mb-2">
          هل لديك كود خصم أو قسيمة ورشة؟
        </label>
        <div className="flex gap-2">
          <div className="relative flex-1">
            <input
              type="text"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
              placeholder="أدخل الكود (جرب GHYAR10)"
              className="w-full bg-slate-50 border border-slate-200 rounded-xl py-2.5 pr-9 pl-3 text-sm focus:outline-none focus:border-blue-600"
            />
            <Tag className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
          </div>
          <button
            type="submit"
            className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-sm font-bold rounded-xl transition-colors"
          >
            تطبيق
          </button>
        </div>
        {couponApplied && (
          <p className="text-xs text-emerald-600 font-bold mt-1.5">
            تم تطبيق خصم 10% بنجاح!
          </p>
        )}
      </form>

      {/* تفاصيل الحساب */}
      <div className="space-y-3 text-sm border-b border-slate-100 pb-4 mb-4">
        <div className="flex justify-between text-slate-600">
          <span>المجموع الفرعي للقطع</span>
          <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
        </div>

        {discount > 0 && (
          <div className="flex justify-between text-emerald-600">
            <span>الخصم الترويجي</span>
            <span className="font-bold">-${discount.toFixed(2)}</span>
          </div>
        )}

        <div className="flex justify-between text-slate-600">
          <span>إجمالي رسوم الشحن والتوصيل</span>
          <span className="font-bold text-slate-900">
            {shippingTotal === 0 ? 'مجاني' : `$${shippingTotal.toFixed(2)}`}
          </span>
        </div>

        <div className="flex justify-between text-slate-600">
          <span>ضريبة القيمة المضافة ({(vatRate * 100).toFixed(0)}%)</span>
          <span className="font-bold text-slate-900">${vatAmount.toFixed(2)}</span>
        </div>
      </div>

      {/* الإجمالي النهائي */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <span className="text-base font-black text-slate-900 block">الإجمالي النهائي</span>
          <span className="text-[11px] text-slate-400">شامل الضريبة والتوصيل</span>
        </div>
        <span className="text-2xl font-black text-blue-600">
          ${grandTotal.toFixed(2)}
        </span>
      </div>

      {/* زر إتمام الشراء */}
      <button
        onClick={onCheckout}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-6 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 transition-all active:scale-[0.99]"
      >
        <span>متابعة لإتمام الطلب</span>
        <ArrowLeft className="w-5 h-5" />
      </button>

      {/* شارات الثقة */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-center gap-4 text-xs text-slate-500">
        <span className="flex items-center gap-1">
          <Lock className="w-3.5 h-3.5 text-emerald-600" />
          دفع آمن 100%
        </span>
        <span className="flex items-center gap-1">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
          ضمان استرجاع القطع
        </span>
      </div>
    </div>
  );
};