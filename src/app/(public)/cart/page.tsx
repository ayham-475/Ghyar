'use client';

import React, { useState } from 'react';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { StoreCart } from '../../../features/cart/types/cart';
import { StoreCartGroup } from '../../../features/cart/components/StoreCartGroup';
import { VinVerificationBox } from '../../../features/cart/components/VinVerificationBox';
import { OrderSummary } from '../../../features/cart/components/OrderSummary';

const initialCartData: StoreCart[] = [
  {
    storeId: 'store-1',
    storeName: 'مركز الأمانة لقطع غيار تويوتا',
    storeLocation: 'صنعاء - شارع تعز',
    isVerified: true,
    estimatedDelivery: 'خلال 24 ساعة',
    shippingFee: 5.0,
    items: [
      {
        id: 'item-1',
        partNumber: '04465-02220',
        name: 'بلاطات فرامل أمامي (سيراميك)',
        brand: 'تويوتا (Toyota)',
        condition: 'original',
        compatibleVehicle: 'تويوتا كورولا 2014 - 2019',
        price: 60.0,
        quantity: 1,
        maxStock: 120,
      },
      {
        id: 'item-2',
        partNumber: '90915-YZZF2',
        name: 'فلتر زيت مكينة أصلي',
        brand: 'تويوتا (Toyota)',
        condition: 'original',
        compatibleVehicle: 'تويوتا كورولا / يارس',
        price: 12.0,
        quantity: 2,
        maxStock: 50,
      },
    ],
  },
  {
    storeId: 'store-2',
    storeName: 'الرواد لقطع الغيار اليابانية والكورية',
    storeLocation: 'صنعاء - شارع الستين',
    isVerified: true,
    estimatedDelivery: '1 - 2 يوم عمل',
    shippingFee: 0, // شحن مجاني
    items: [
      {
        id: 'item-3',
        partNumber: '43512-02240',
        name: 'هوب فرامل أمامي مهوى',
        brand: 'Brembo',
        condition: 'oem',
        compatibleVehicle: 'تويوتا كورولا 2014 - 2019',
        price: 45.0,
        quantity: 2,
        maxStock: 15,
      },
    ],
  },
];

export default function CartPage() {
  const [storesCart, setStoresCart] = useState<StoreCart[]>(initialCartData);
  const [vinNumber, setVinNumber] = useState<string>('');

  const handleUpdateQuantity = (storeId: string, itemId: string, newQty: number) => {
    if (newQty < 1) return;
    setStoresCart((prev) =>
      prev.map((store) =>
        store.storeId === storeId
          ? {
              ...store,
              items: store.items.map((item) =>
                item.id === itemId ? { ...item, quantity: newQty } : item
              ),
            }
          : store
      )
    );
  };

  const handleRemoveItem = (storeId: string, itemId: string) => {
    setStoresCart((prev) =>
      prev
        .map((store) =>
          store.storeId === storeId
            ? { ...store, items: store.items.filter((item) => item.id !== itemId) }
            : store
        )
        .filter((store) => store.items.length > 0) // حذف المتجر إذا فرغت منتجاته
    );
  };

  const totalItemsCount = storesCart.reduce(
    (total, store) => total + store.items.reduce((sum, item) => sum + item.quantity, 0),
    0
  );

  const subtotal = storesCart.reduce(
    (total, store) =>
      total + store.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    0
  );

  const shippingTotal = storesCart.reduce((total, store) => total + store.shippingFee, 0);

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8" dir="rtl">
      <div className="max-w-7xl mx-auto">
        {/* رأس الصفحة */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-[#09111E] text-amber-400 flex items-center justify-center shadow-sm">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-black text-slate-900">سلة المشتريات</h1>
              <p className="text-sm text-slate-500">
                لديك <strong className="text-slate-800">{totalItemsCount} قطع</strong> موزعة على{' '}
                <strong className="text-slate-800">{storesCart.length} متاجر</strong> معتمدة
              </p>
            </div>
          </div>

          <button className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2.5 rounded-xl transition-colors">
            <ArrowRight className="w-4 h-4" />
            مواصلة التسوق
          </button>
        </div>

        {/* حالة السلة الفارغة */}
        {storesCart.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
            <ShoppingBag className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-slate-800 mb-2">سلة المشتريات فارغة حالياً</h2>
            <p className="text-sm text-slate-500 mb-6">
              ابحث برقم القطعة أو اختر موديل سيارتك للعثور على أفضل العروض من المتاجر المعتمدة.
            </p>
            <button className="bg-blue-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-blue-700 transition-colors">
              تصفح قطع الغيار
            </button>
          </div>
        ) : (
          /* تقسيم الشاشة: المنتجات يميناً (8 أعمدة) والملخص يساراً (4 أعمدة) */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <VinVerificationBox vin={vinNumber} onVinChange={setVinNumber} />

              {storesCart.map((storeCart) => (
                <StoreCartGroup
                  key={storeCart.storeId}
                  storeCart={storeCart}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                />
              ))}
            </div>

            <div className="lg:col-span-4">
              <OrderSummary
                subtotal={subtotal}
                shippingTotal={shippingTotal}
                onCheckout={() => alert(`جاري الانتقال للدفع - رقم الهيكل: ${vinNumber || 'غير مدخل'}`)}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}