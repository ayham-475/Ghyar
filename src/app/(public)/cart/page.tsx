'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag, ArrowRight } from 'lucide-react';
import { useCartPage } from '../../../features/cart/hooks/useCartPage';
import { CartHeaderHero } from '../../../features/cart/components/CartHeaderHero';
import { StoreCartGroup } from '../../../features/cart/components/StoreCartGroup';
import { SavedForLaterSection } from '../../../features/cart/components/SavedForLaterSection';
import { CartOrderSummary } from '../../../features/cart/components/CartOrderSummary';

export default function CartPage() {
  const {
    cartType,
    setCartType,
    buyerMode,
    setBuyerMode,
    storeGroups,
    savedItems,
    totalActiveUnits,
    selectedCount,
    subTotal,
    b2bSavings,
    shippingTotal,
    storeBreakdowns,
    isLoading,
    handleToggleItemSelect,
    handleToggleStoreSelect,
    handleUpdateQty,
    handleSaveForLater,
    handleMoveToCart,
    handleRemoveItem,
    handleProceedCheckout,
  } = useCartPage();

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F8FAFC] pb-28 lg:pb-14 pt-4 sm:pt-6"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-6">
        {/* 1. الترويسة الذكية */}
        <CartHeaderHero
          activeItemsCount={totalActiveUnits}
          storesCount={storeGroups.length}
          cartType={cartType}
          onCartTypeChange={setCartType}
          buyerMode={buyerMode}
          onBuyerModeChange={setBuyerMode}
        />

        {/* 2. هيكل التحميل الفوري (Skeleton) */}
        {isLoading ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 animate-pulse">
            <div className="lg:col-span-8 space-y-4">
              <div className="h-56 bg-white rounded-2xl border border-slate-200/80" />
              <div className="h-56 bg-white rounded-2xl border border-slate-200/80" />
            </div>
            <div className="lg:col-span-4">
              <div className="h-96 bg-white rounded-3xl border border-slate-200/80" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* العمود الأيمن: مجموعات المتاجر + المحفوظات */}
            <div className="lg:col-span-8 space-y-5">
              {storeGroups.length === 0 ? (
                <section className="bg-white rounded-3xl border border-slate-200/90 p-10 sm:p-14 text-center shadow-2xs">
                  <div className="w-20 h-20 rounded-3xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <h2 className="text-xl font-black text-[#0F172A] mb-2">
                    {cartType === 'express_checkout'
                      ? 'لا توجد قطع في الشراء الفوري حالياً'
                      : 'سلة المشتريات فارغة'}
                  </h2>
                  <p className="text-sm font-bold text-slate-500 max-w-md mx-auto mb-6">
                    تصفح قطع الغيار الأصلية والبديلة المتوافقة مع سيارتك وأضفها
                    للسلة لمقارنة الشحن وإتمام الطلب بفاتورة واحدة.
                  </p>
                  <Link
                    href="/"
                    className="inline-flex items-center gap-2 h-12 px-6 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white font-black text-sm shadow-lg shadow-blue-500/20 transition-all"
                  >
                    <ArrowRight className="w-4 h-4" />
                    <span>تصفح قطع الغيار الآن</span>
                  </Link>
                </section>
              ) : (
                storeGroups.map((group) => (
                  <StoreCartGroup
                    key={`store-${group.store.storeId}`}
                    store={group.store}
                    items={group.items}
                    buyerMode={buyerMode}
                    onToggleStoreSelect={handleToggleStoreSelect}
                    onToggleItemSelect={handleToggleItemSelect}
                    onUpdateQty={handleUpdateQty}
                    onSaveForLater={handleSaveForLater}
                    onRemove={handleRemoveItem}
                  />
                ))
              )}

              {/* قسم القطع المحفوظة لوقت لاحق */}
              <SavedForLaterSection
                items={savedItems}
                buyerMode={buyerMode}
                onMoveToCart={handleMoveToCart}
                onRemove={handleRemoveItem}
              />
            </div>

            {/* العمود الأيسر: ملخص الطلب الموحد */}
            <div className="lg:col-span-4">
              <CartOrderSummary
                selectedCount={selectedCount}
                buyerMode={buyerMode}
                subTotal={subTotal}
                b2bSavings={b2bSavings}
                shippingTotal={shippingTotal}
                storeBreakdowns={storeBreakdowns}
                onProceedCheckout={handleProceedCheckout}
              />
            </div>
          </div>
        )}
      </div>
    </main>
  );
}