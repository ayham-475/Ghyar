'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  ShoppingCart,
  Menu,
  X,
  UserPlus,
  LogIn,
  ChevronLeft,
} from 'lucide-react';
import { GUEST_NAV_ITEMS } from '../../features/data/landingData';
import CartModal from './CartModal';
import { useLogicProduct_cart_Comonents } from '../../features/buyer/buyer-home/components/shared/ٍshared_Logic_cart_and_Products';

// مسار الشعار من مجلد public (عدّله هنا فقط إذا قمت بتغيير اسم الملف مستقبلاً)
const BRAND_LOGO_SRC = '/شعار غيار.jfif';

export default function GuestHeader() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(
    GUEST_NAV_ITEMS[0]?.href || '#hero'
  );

  const { cartCount } = useLogicProduct_cart_Comonents();

  // إغلاق قائمة الهاتف تلقائياً عند تكبير الشاشة أو الضغط على Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsMobileMenuOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
    href: string
  ) => {
    setIsMobileMenuOpen(false);

    if (href.startsWith('#')) {
      e.preventDefault();
      setActiveItem(href);

      const targetId = href.substring(1);
      const element = document.getElementById(targetId);

      if (element) {
        const headerOffset = window.innerWidth < 1024 ? 76 : 90;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition =
          elementPosition + window.scrollY - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }
  };

  return (
    <>
      <header
        dir="rtl"
        className="w-full bg-[#051C2C]/95 backdrop-blur-md border-b border-[#0E354F] sticky top-0 z-50 shadow-[0_6px_28px_rgba(3,16,26,0.35)]"
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 h-[72px] sm:h-[80px] lg:h-[88px] flex items-center justify-between gap-3">
          {/* اليمين: زر القائمة للهاتف والتابلت + الشعار الدائري البارز */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
              aria-expanded={isMobileMenuOpen}
              className="lg:hidden w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-amber-400" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <Link
              href="/"
              onClick={(e) => handleSmoothScroll(e, '#hero')}
              aria-label="منصة غيار لقطع الغيار - الرئيسية"
              className="relative flex items-center justify-center group shrink-0 focus:outline-none"
            >
              {/* هالة إضاءة ذهبية ناعمة خلف الشعار لإبرازه */}
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full bg-amber-400/20 blur-md opacity-75 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 pointer-events-none"
              />

              {/* إطار ذهبي دائري مصقول يحتضن الشعار بتناسق مع ارتفاع الهيدر */}
              <div className="relative w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] lg:w-[72px] lg:h-[72px] rounded-full p-[2px] bg-gradient-to-br from-[#FDE047] via-[#F59E0B] to-[#92400E] shadow-[0_4px_18px_rgba(245,158,11,0.32)] group-hover:shadow-[0_6px_24px_rgba(251,191,36,0.5)] group-hover:scale-[1.04] transition-all duration-300">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#041629] flex items-center justify-center">
                  <img
                    src={BRAND_LOGO_SRC}
                    alt="شعار منصة غيار لقطع الغيار"
                    fetchPriority="high"
                    className="w-full h-full object-cover scale-[1.05] select-none"
                  />
                </div>
              </div>
            </Link>

            {/* فاصل عمودي أنيق يفصل الشعار عن روابط التنقل في الشاشات الكبيرة */}
            <div
              aria-hidden="true"
              className="hidden lg:block h-9 w-px bg-gradient-to-b from-transparent via-[#194B6B] to-transparent mr-1"
            />
          </div>

          {/* الوسط: روابط التنقل للشاشات الكبيرة */}
          <nav
            aria-label="التنقل الرئيسي"
            className="hidden lg:flex items-center gap-1 xl:gap-2"
          >
            {GUEST_NAV_ITEMS.map((item) => {
              const isActive = activeItem === item.href;

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleSmoothScroll(e, item.href)}
                  className={`relative px-3.5 xl:px-4.5 py-2.5 rounded-lg text-[14.5px] xl:text-[15px] transition-all ${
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

          {/* اليسار: أزرار الحساب والسلة */}
          <div className="flex items-center gap-2 sm:gap-2.5 lg:gap-3 shrink-0">
            <Link
              href="/register"
              className="hidden sm:inline-flex h-[40px] lg:h-[44px] px-4 lg:px-6 rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#F97316] hover:from-[#F59E0B] hover:to-[#EA580C] text-[#0F172A] font-black text-[13px] lg:text-[14px] items-center justify-center shadow-md shadow-amber-500/15 transition-all shrink-0"
            >
              إنشاء حساب
            </Link>

            <Link
              href="/login"
              className="h-10 sm:h-[40px] lg:h-[44px] px-3 sm:px-4 lg:px-6 rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] text-white font-bold text-[12.5px] sm:text-[13px] lg:text-[14px] flex items-center justify-center gap-1.5 transition-colors shrink-0"
            >
              <LogIn className="w-3.5 h-3.5 sm:hidden text-[#FBBF24]" />
              <span>
                <span className="sm:hidden">دخول</span>
                <span className="hidden sm:inline">تسجيل الدخول</span>
              </span>
            </Link>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="سلة المشتريات"
              className="relative w-10 h-10 sm:w-[44px] sm:h-[40px] lg:w-[46px] lg:h-[44px] rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-slate-100" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#EF4444] text-white font-extrabold text-[10.5px] flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* =============================================================== */}
        {/* القائمة المنزلقة للهواتف والتابلت (< 1024px)                   */}
        {/* =============================================================== */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#062134] border-t border-[#0E354F] px-4 pt-3 pb-6 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            <nav aria-label="قائمة الجوال" className="flex flex-col gap-1.5 mb-5">
              {GUEST_NAV_ITEMS.map((item) => {
                const isActive = activeItem === item.href;
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleSmoothScroll(e, item.href)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-[14.5px] transition-colors ${
                      isActive
                        ? 'bg-[#0B3552] text-white font-black border border-[#0EA5E9]/40'
                        : 'text-slate-200 hover:bg-[#082940] font-bold'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronLeft
                      className={`w-4 h-4 ${
                        isActive ? 'text-[#0EA5E9]' : 'text-slate-500'
                      }`}
                    />
                  </Link>
                );
              })}
            </nav>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-4 border-t border-[#0E354F]">
              <Link
                href="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="h-12 rounded-xl bg-gradient-to-b from-[#FBBF24] to-[#F97316] text-[#0F172A] font-black text-[14px] flex items-center justify-center gap-2 shadow-md"
              >
                <UserPlus className="w-4 h-4" />
                <span>إنشاء حساب جديد (عميل / متجر / ورشة)</span>
              </Link>

              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="sm:hidden h-11 rounded-xl bg-[#08263A] border border-[#194B6B] text-white font-bold text-[13.5px] flex items-center justify-center gap-2"
              >
                <LogIn className="w-4 h-4 text-[#38BDF8]" />
                <span>تسجيل الدخول</span>
              </Link>
            </div>
          </div>
        )}
      </header>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}