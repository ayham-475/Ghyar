import React from 'react';
import { Store, MapPin, Truck, BadgeCheck } from 'lucide-react';
import { StoreCart } from '@/types/cart';
import { CartItemCard } from './CartItemCard';

interface StoreCartGroupProps {
  storeCart: StoreCart;
  onUpdateQuantity: (storeId: string, itemId: string, newQty: number) => void;
  onRemoveItem: (storeId: string, itemId: string) => void;
}

export const StoreCartGroup: React.FC<StoreCartGroupProps> = ({
  storeCart,
  onUpdateQuantity,
  onRemoveItem,
}) => {
  const storeSubtotal = storeCart.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
      {/* ترويسة المتجر */}
      <div className="bg-slate-50/80 px-5 py-3.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-600 flex items-center justify-center">
            <Store className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-slate-900">{storeCart.storeName}</h3>
              {storeCart.isVerified && (
                <BadgeCheck className="w-4 h-4 text-blue-600 fill-blue-50" />
              )}
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                {storeCart.storeLocation}
              </span>
              <span className="flex items-center gap-1 text-emerald-700 font-medium">
                <Truck className="w-3.5 h-3.5" />
                التوصيل: {storeCart.estimatedDelivery}
              </span>
            </div>
          </div>
        </div>

        <div className="text-xs bg-white px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600">
          شحن المتجر:{' '}
          <strong className="text-slate-900">
            {storeCart.shippingFee === 0 ? 'مجاني' : `$${storeCart.shippingFee.toFixed(2)}`}
          </strong>
        </div>
      </div>

      {/* قائمة القطع التابعة لهذا المتجر */}
      <div className="divide-y divide-slate-100">
        {storeCart.items.map((item) => (
          <CartItemCard
            key={item.id}
            item={item}
            onUpdateQuantity={(itemId, qty) => onUpdateQuantity(storeCart.storeId, itemId, qty)}
            onRemove={(itemId) => onRemoveItem(storeCart.storeId, itemId)}
          />
        ))}
      </div>

      {/* تذييل فرعي للمتجر */}
      <div className="bg-slate-50/40 px-5 py-2.5 border-t border-slate-100 flex justify-end text-xs text-slate-500">
        مجموع منتجات المتجر: <strong className="text-slate-800 mr-1.5">${storeSubtotal.toFixed(2)}</strong>
      </div>
    </div>
  );
};