import React from 'react';
import { Trash2, Plus, Minus, ShieldCheck, Car, Hash } from 'lucide-react';
import { CartItem, PartCondition } from '../types/cart';

interface CartItemCardProps {
  item: CartItem;
  onUpdateQuantity: (id: string, newQty: number) => void;
  onRemove: (id: string) => void;
}

const conditionBadges: Record<PartCondition, { label: string; style: string }> = {
  original: { label: 'أصلي (وكالة)', style: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  oem: { label: 'بديل مطابق (OEM)', style: 'bg-blue-50 text-blue-700 border-blue-200' },
  aftermarket: { label: 'تجاري درجة أولى', style: 'bg-amber-50 text-amber-700 border-amber-200' },
};

export const CartItemCard: React.FC<CartItemCardProps> = ({
  item,
  onUpdateQuantity,
  onRemove,
}) => {
  const badge = conditionBadges[item.condition];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 border-b border-slate-100 last:border-none hover:bg-slate-50/50 transition-colors">
      {/* صورة وتفاصيل القطعة */}
      <div className="flex items-start gap-4 flex-1">
        <div className="w-20 h-20 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 overflow-hidden">
          {item.imageUrl ? (
            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-slate-700 border-4 border-amber-500" />
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <h4 className="font-bold text-slate-900 text-base">{item.name}</h4>
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${badge.style}`}>
              {badge.label}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="flex items-center gap-1 font-mono bg-slate-100 px-2 py-0.5 rounded text-slate-700">
              <Hash className="w-3.5 h-3.5 text-slate-400" />
              {item.partNumber}
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
              العلامة: <strong className="text-slate-700">{item.brand}</strong>
            </span>
            <span className="flex items-center gap-1">
              <Car className="w-3.5 h-3.5 text-slate-400" />
              {item.compatibleVehicle}
            </span>
          </div>
        </div>
      </div>

      {/* السعر والتحكم بالكمية */}
      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-none border-slate-100">
        {/* أزرار الكمية */}
        <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
            disabled={item.quantity >= item.maxStock}
            className="p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
            aria-label="زيادة الكمية"
          >
            <Plus className="w-4 h-4" />
          </button>
          <span className="px-3.5 font-bold text-slate-800 text-sm select-none">
            {item.quantity}
          </span>
          <button
            onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 transition-colors"
            aria-label="إنقاص الكمية"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>

        {/* الإجمالي للقطعة */}
        <div className="text-left min-w-[80px]">
          <div className="font-black text-lg text-slate-900">
            ${(item.price * item.quantity).toFixed(2)}
          </div>
          {item.quantity > 1 && (
            <div className="text-[11px] text-slate-400">
              ${item.price.toFixed(2)} للقطعة
            </div>
          )}
        </div>

        {/* زر الحذف */}
        <button
          onClick={() => onRemove(item.id)}
          className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="حذف من السلة"
        >
          <Trash2 className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};