'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  PackageOpen,
  ArrowLeft,
  Trash2,
  UserCheck,
  Sparkles,
} from 'lucide-react';
import { BuyerMode, CartItemUI, CartType} from '../../../features/cart/types';
import { INITIAL_CART_ITEMS, MOCK_STORES } from '../../../features/cart/mockCartData';
import { CartHeaderHero } from '../../../features/cart/components/CartHeaderHero';
import { StoreCartGroup } from '../../../features/cart/components/StoreCartGroup';
import { SavedForLaterSection } from '../../../features/cart/components/SavedForLaterSection';
import { CartOrderSummary } from '../../../features/cart/components/CartOrderSummary';
import { useToast } from '../../../Hooks/UseContext/useToast';

export default function ShoppingCartPage() {
  const { toast } = useToast();

  const [items, setItems] = useState<CartItemUI[]>(INITIAL_CART_ITEMS);
  const [cartType, setCartType] = useState<CartType>('standard');
  const [buyerMode, setBuyerMode] = useState<BuyerMode>('b2c');

  const activeItems = useMemo(
    () => items.filter((i) => !i.isSavedForLater),
    [items]
  );
  const savedItems = useMemo(
    () => items.filter((i) => i.isSavedForLater),
    [items]
  );

  // تجميع القطع النشطة حسب المتجر (store_id)
  const groupedByStore = useMemo(() => {
    const groups: Record<string, CartItemUI[]> = {};
    activeItems.forEach((item) => {
      if (!groups[item.storeId]) groups[item.storeId] = [];
      groups[item.storeId].push(item);
    });
    return Object.entries(groups).map(([storeId, storeItems]) => ({
      store: MOCK_STORES[storeId],
      items: storeItems,
    }));
  }, [activeItems]);

  const allActiveSelected =
    activeItems.length > 0 && activeItems.every((i) => i.isSelected);
  const selectedItems = activeItems.filter((i) => i.isSelected);

  // الحسابات العرضية لملخص الطلب
  const { subTotal, b2bSavings, shippingTotal, storeBreakdowns } = useMemo(() => {
    let sub = 0;
    let savings = 0;
    let shipping = 0;
    const breakdowns: {
      storeId: string;
      storeName: string;
      subTotal: number;
      shippingFee: number;
    }[] = [];

    groupedByStore.forEach(({ store, items: storeItems }) => {
      const storeSelected = storeItems.filter((i) => i.isSelected);
      if (storeSelected.length === 0) return;

      let storeSub = 0;
      storeSelected.forEach((item) => {
        const unit =
          buyerMode === 'b2b' && item.b2bUnitPriceYer
            ? item.b2bUnitPriceYer
            : item.currentUnitPriceYer;
        storeSub += unit * item.quantity;

        if (buyerMode === 'b2b' && item.b2bUnitPriceYer) {
          savings += (item.currentUnitPriceYer - item.b2bUnitPriceYer) * item.quantity;
        }
      });

      const fee =
        storeSub >= store.freeShippingThresholdYer ? 0 : store.shippingFeeYer;

      sub += storeSub;
      shipping += fee;
      breakdowns.push({
        storeId: store.storeId,
        storeName: store.storeName,
        subTotal: storeSub,
        shippingFee: fee,
      });
    });

    return {
      subTotal: sub,
      b2bSavings: savings,
      shippingTotal: shipping,
      storeBreakdowns: breakdowns,
    };
  }, [groupedByStore, buyerMode]);

  // دوال التفاعل البصري (UI Only)
  const toggleSelectAll = () => {
    const nextVal = !allActiveSelected;
    setItems((prev) =>
      prev.map((i) => (i.isSavedForLater ? i : { ...i, isSelected: nextVal }))
    );
  };

  const toggleStoreSelect = (storeId: string, selectAll: boolean) => {
    setItems((prev) =>
      prev.map((i) =>
        !i.isSavedForLater && i.storeId === storeId
          ? { ...i, isSelected: selectAll }
          : i
      )
    );
  };

  const toggleItemSelect = (id: string) => {
    setItems((prev) =>
      prev.map((i) => (i.id === id ? { ...i, isSelected: !i.isSelected } : i))
    );
  };

  const updateItemQty = (id: string, nextQty: number) => {
    if (nextQty < 1) return;
    setItems((prev) =>
      prev.map((i) =>
        i.id === id
          ? { ...i, quantity: Math.min(nextQty, i.maxAvailableQty) }
          : i
      )
    );
  };

  const moveToSavedForLater = (id: string) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, isSavedForLater: true, isSelected: false } : i
      )
    );
    toast.info('تم نقل القطعة إلى قائمة «محفوظة لوقت لاحق»');
  };

  const moveBackToCart = (id: string) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, isSavedForLater: false, isSelected: true } : i
      )
    );
    toast.success('تمت إعادة القطعة إلى السلة وتحديدها للدفع');
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
    toast.info('تمت إزالة القطعة من السلة');
  };

  const removeSelectedItems = () => {
    if (selectedItems.length === 0) return;
    setItems((prev) => prev.filter((i) => i.isSavedForLater || !i.isSelected));
    toast.info(`تم حذف (${selectedItems.length}) قطع محددة من السلة`);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-5 sm:py-8 pb-28 lg:pb-12" dir="rtl">
      <div className="max-w-[1360px] mx-auto px-3.5 sm:px-6 space-y-5">
        {/* 1. ترويسة السلة وشريط الخطوات */}
        <CartHeaderHero
          activeItemsCount={activeItems.length}
          storesCount={groupedByStore.length}
          cartType={cartType}
          onCartTypeChange={setCartType}
          buyerMode={buyerMode}
          onBuyerModeChange={setBuyerMode}
        />

        {/* 2. شريط الزائر اللطيف لحفظ السلة ومزامنتها (guest_session_token) */}
        <div className="bg-white border border-blue-200/80 rounded-2xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-2xs">
          <div className="flex items-center gap-2.5 text-[12px] sm:text-[12.5px] font-bold text-slate-700">
            <div className="w-8 h-8 rounded-xl bg-blue-50 text-[#0057FF] flex items-center justify-center shrink-0">
              <UserCheck className="w-4 h-4" />
            </div>
            <span>
              {buyerMode === 'b2b'
                ? 'وضع الورشة المعتمدة مفعّل: تظهر لك أسعار الجملة (B2B) مع إمكانية دمج قطع عدة مركبات في طلب واحد.'
                : 'سلتك محفوظة مؤقتاً على هذا الجهاز — سجّل دخولك لحفظ سياراتك ومزامنة السلة والوصول لعروض الورش.'}
            </span>
          </div>
          {buyerMode === 'b2c' && (
            <Link
              href="/login"
              className="text-[12px] font-black text-[#0057FF] hover:underline shrink-0 self-end sm:self-auto"
            >
              تسجيل الدخول ←
            </Link>
          )}
        </div>

        {/* 3. الشبكة الرئيسية: 8 أعمدة للقطع + 4 أعمدة للملخص المالي */}
        {activeItems.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200/90 p-10 sm:p-16 text-center space-y-4 shadow-2xs">
            <div className="w-20 h-20 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <PackageOpen className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h2 className="text-[19px] font-black text-[#0F172A]">
                سلة المشتريات فارغة حالياً
              </h2>
              <p className="text-[13px] font-bold text-slate-500 max-w-md mx-auto">
                ابحث برقم القطعة (OEM) أو اختر سيارتك من المرآب للعثور على القطع
                المتوافقة المضمونة بأفضل الأسعار.
              </p>
            </div>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/"
                className="h-11 px-6 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white text-[13px] font-black inline-flex items-center gap-2 shadow-md shadow-blue-500/20"
              >
                <span>تصفح قطع الغيار</span>
                <ArrowLeft className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={() => setItems(INITIAL_CART_ITEMS)}
                className="h-11 px-5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[13px] font-black inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>استعادة البيانات التجريبية</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* العمود الأيمن (8 أعمدة): شريط التحكم + مجموعات المتاجر + المحفوظات */}
            <div className="lg:col-span-8 space-y-4">
              {/* شريط تحديد الكل والحذف الجماعي */}
              <div className="bg-white rounded-2xl border border-slate-200/90 px-4 py-3 flex items-center justify-between gap-3 shadow-2xs">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={allActiveSelected}
                    onChange={toggleSelectAll}
                    className="w-5 h-5 rounded-md border-slate-300 text-[#0057FF] focus:ring-[#0057FF] cursor-pointer"
                  />
                  <span className="text-[13px] font-black text-[#0F172A]">
                    تحديد جميع القطع ({selectedItems.length} / {activeItems.length})
                  </span>
                </label>

                {selectedItems.length > 0 && (
                  <button
                    type="button"
                    onClick={removeSelectedItems}
                    className="text-[12px] font-extrabold text-rose-600 hover:bg-rose-50 px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>حذف المحدد ({selectedItems.length})</span>
                  </button>
                )}
              </div>

              {/* مجموعات المتاجر */}
              {groupedByStore.map(({ store, items: storeItems }) => (
                <StoreCartGroup
                  key={store.storeId}
                  store={store}
                  items={storeItems}
                  buyerMode={buyerMode}
                  onToggleStoreSelect={toggleStoreSelect}
                  onToggleItemSelect={toggleItemSelect}
                  onUpdateQty={updateItemQty}
                  onSaveForLater={moveToSavedForLater}
                  onRemove={removeItem}
                />
              ))}

              {/* قسم المحفوظة لوقت لاحق */}
              <SavedForLaterSection
                items={savedItems}
                buyerMode={buyerMode}
                onMoveToCart={moveBackToCart}
                onRemove={removeItem}
              />
            </div>

            {/* العمود الأيسر (4 أعمدة): الملخص المالي */}
            <div className="lg:col-span-4">
              <CartOrderSummary
                selectedCount={selectedItems.length}
                buyerMode={buyerMode}
                subTotal={subTotal}
                b2bSavings={b2bSavings}
                shippingTotal={shippingTotal}
                storeBreakdowns={storeBreakdowns}
                onProceedCheckout={() =>
                  toast.success(
                    `جاهز للانتقال لخطوة الدفع وحجز (${selectedItems.length}) قطع لمدة 15 دقيقة`,
                    'معاينة الانتقال للدفع'
                  )
                }
              />
            </div>
          </div>
        )}

        {/* إذا كانت السلة فارغة ولكن توجد قطع محفوظة للاحقاً */}
        {activeItems.length === 0 && savedItems.length > 0 && (
          <SavedForLaterSection
            items={savedItems}
            buyerMode={buyerMode}
            onMoveToCart={moveBackToCart}
            onRemove={removeItem}
          />
        )}
      </div>
    </div>
  );
}