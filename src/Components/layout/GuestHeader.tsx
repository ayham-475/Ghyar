'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { GUEST_NAV_ITEMS } from '../../features/data/landingData';

// تأكد من تعديل هذا المسار ليتطابق مع مكان ملف CartModal في مشروعك
import CartModal from './CartModal'; 

export default function GuestHeader() {
  // حالة التحكم بظهور وإخفاء نافذة السلة
  const [isCartOpen, setIsCartOpen] = useState(false);

  // رقم تجريبي يمثل عدد المنتجات في السلة (يمكنك ربطه لاحقاً بـ Context API أو Redux)
  const cartItemsCount = 4;

  return (
    <>
      <header className="w-full bg-[#051C2C] border-b border-[#0E354F] sticky top-0 z-50">
        <div className="max-w-[1360px] mx-auto px-6 h-[84px] flex items-center justify-between">
          
          {/* الشعار وهوية المنصة */}
          <Link href="/" className="flex items-center gap-3.5 group">
            <div className="flex flex-col text-right">
              <span className="text-[26px] font-black text-white leading-none tracking-tight">
                غِـيَـار
              </span>
              <span className="text-[9px] font-extrabold text-[#F59E0B] tracking-[0.14em] mt-1 uppercase">
                GHYAR AUTO PARTS
              </span>
            </div>
          </Link>

          {/* روابط التنقل الوسطى */}
          <nav className="hidden lg:flex items-center gap-2">
            {GUEST_NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className={`relative px-5 py-2.5 rounded-lg text-[15px] transition-all ${
                  item.isActive
                    ? 'bg-[#092C44] text-white font-extrabold'
                    : 'text-slate-200 hover:text-white hover:bg-[#08263A]/60 font-bold'
                }`}
              >
                {item.label}
                {item.isActive && (
                  <span className="absolute bottom-0 right-3 left-3 h-[3px] bg-[#0EA5E9] rounded-t-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* أزرار الحساب والسلة (أقصى اليسار) */}
          <div className="flex items-center gap-3">
            {/* زر إنشاء حساب */}
            <Link
              href="/register"
              className="h-[44px] px-6 rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#F97316] hover:from-[#F59E0B] hover:to-[#EA580C] text-[#0F172A] font-black text-[14px] flex items-center justify-center shadow-md shadow-amber-500/15 transition-all"
            >
              إنشاء حساب
            </Link>

            {/* زر تسجيل الدخول */}
            <Link
              href="/login"
              className="h-[44px] px-6 rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] text-white font-bold text-[14px] flex items-center justify-center transition-colors"
            >
              تسجيل الدخول
            </Link>

            {/* زر سلة المشتريات (يفتح السلة عند النقر) */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="سلة المشتريات"
              className="relative w-[46px] h-[44px] rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 text-slate-100" />
              
              {/* شارة عدد المنتجات (تظهر فقط إذا كان هناك منتجات) */}
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#EF4444] text-white font-extrabold text-[11px] flex items-center justify-center shadow">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      {/* 
        استدعاء مكون نافذة السلة 
        - نمرر isOpen لتعرف السلة متى تظهر
        - نمرر onClose لتستطيع السلة إغلاق نفسها (عند ضغط زر X أو الخلفية)
      */}
      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </>
  );
}