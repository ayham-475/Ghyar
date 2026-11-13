'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { GUEST_NAV_ITEMS } from '../../features/data/landingData';
import CartModal from './CartModal'; 

export default function GuestHeader() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // حالة جديدة لتتبع الرابط النشط حالياً، ونعطيها قيمة افتراضية للرابط الأول (الرئيسية)
  const [activeItem, setActiveItem] = useState(GUEST_NAV_ITEMS[0]?.href || '#hero');

  const cartItemsCount = 4;

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      
      // تحديث الحالة لتفعيل الرابط الذي تم الضغط عليه
      setActiveItem(href);

      const targetId = href.substring(1);
      const element = document.getElementById(targetId);
      
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <>
      <header className="w-full bg-[#051C2C] border-b border-[#0E354F] sticky top-0 z-50">
        <div className="max-w-[1360px] mx-auto px-6 h-[84px] flex items-center justify-between">
          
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

          <nav className="hidden lg:flex items-center gap-2">
            {GUEST_NAV_ITEMS.map((item) => {
              // التحقق مما إذا كان هذا الرابط هو النشط حالياً بناءً على الحالة
              const isActive = activeItem === item.href;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`relative px-5 py-2.5 rounded-lg text-[15px] transition-all ${
                    isActive
                      ? 'bg-[#092C44] text-white font-extrabold'
                      : 'text-slate-200 hover:text-white hover:bg-[#08263A]/60 font-bold'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 right-3 left-3 h-[3px] bg-[#0EA5E9] rounded-t-full" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/register"
              className="h-[44px] px-6 rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#F97316] hover:from-[#F59E0B] hover:to-[#EA580C] text-[#0F172A] font-black text-[14px] flex items-center justify-center shadow-md shadow-amber-500/15 transition-all"
            >
              إنشاء حساب
            </Link>

            <Link
              href="/login"
              className="h-[44px] px-6 rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] text-white font-bold text-[14px] flex items-center justify-center transition-colors"
            >
              تسجيل الدخول
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="سلة المشتريات"
              className="relative w-[46px] h-[44px] rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-5 h-5 text-slate-100" />
              {cartItemsCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#EF4444] text-white font-extrabold text-[11px] flex items-center justify-center shadow">
                  {cartItemsCount}
                </span>
              )}
            </button>
          </div>

        </div>
      </header>

      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
      />
    </>
  );
}