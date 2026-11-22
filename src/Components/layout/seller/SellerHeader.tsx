'use client';

import React, { useContext, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  Search,
  Bell,
  MessageSquare,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';

interface SellerHeaderProps {
  onMenuClick?: () => void;
}
import {StoreDataContext} from '../../../Hooks/UseContext/useMerchantStore';

export const SellerHeader = ({ onMenuClick }: SellerHeaderProps) => {
  const {store ,user} = useContext(StoreDataContext);
  // const {value} = storeContext;
  console.log('storeName:', store); // تحقق من القيمة هنا
  const [searchValue, setSearchValue] = useState('');
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // تفعيل اختصار Ctrl+K أو Cmd+K للتركيز السريع على البحث
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleOpenSidebar = () => {
    if (onMenuClick) {
      onMenuClick();
    } else if (typeof window !== 'undefined') {
      window.dispatchEvent(new Event('toggle-seller-sidebar'));
    }
  };

  return (
    <header
      dir="rtl"
      className="h-[64px] sm:h-[72px] bg-white/95 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-3 sm:px-6 shrink-0 sticky top-0 z-30 shadow-2xs gap-2 sm:gap-4"
    >
      {/* اليمين: زر القائمة للهاتف/التابلت + عنوان اللوحة */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={handleOpenSidebar}
          aria-label="فتح قائمة لوحة التحكم"
          className="lg:hidden w-10 h-10 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-center text-[#0F172A] transition-colors cursor-pointer"
        >
          <Menu className="w-5 h-5" />
        </button>

        <h2 className="text-[16px] xl:text-[17px] font-black text-[#0F172A] hidden md:block">
          لوحة تحكم المتجر
        </h2>
      </div>

      {/* الوسط: شريط البحث المتجاوب */}
      <div className="flex-1 max-w-[480px] min-w-0">
        <div className="relative group">
          <input
            ref={searchInputRef}
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            placeholder="ابحث برقم الطلب، العميل، أو القطعة..."
            className="w-full h-10 sm:h-11 pr-9 sm:pr-11 pl-8 md:pl-16 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/15 outline-none text-[12px] font-bold transition-all text-slate-700"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3 sm:right-4 top-3 sm:top-3.5 group-focus-within:text-blue-500 transition-colors pointer-events-none" />

          {searchValue ? (
            <button
              type="button"
              onClick={() => setSearchValue('')}
              aria-label="مسح البحث"
              className="absolute left-2.5 top-2.5 sm:top-3 w-5 h-5 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 flex items-center justify-center cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          ) : (
            <div className="hidden md:flex absolute left-1.5 top-1.5 bg-white border border-slate-200 rounded-full px-2.5 py-1 items-center shadow-2xs pointer-events-none">
              <span
                dir="ltr"
                className="text-[10px] font-black text-slate-400 tracking-wider"
              >
                Ctrl+K
              </span>
            </div>
          )}
        </div>
      </div>

      {/* اليسار: الأدوات السريعة وبيانات التاجر */}
      <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
        {/* زر زيارة المتجر */}
        <Link
          href="/"
          target="_blank"
          className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-extrabold hover:bg-blue-100 transition-colors border border-blue-100"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          <span>زيارة المتجر</span>
        </Link>

        {/* الرسائل والإشعارات */}
        <div className="flex items-center gap-1 sm:gap-1.5">
          <Link
            href="/messages"
            aria-label="الرسائل"
            className="hidden sm:flex relative w-9 h-9 rounded-full hover:bg-slate-100 items-center justify-center text-slate-600 transition-colors"
          >
            <MessageSquare className="w-4 h-4" />
          </Link>

          <Link
            href="/notifications"
            aria-label="الإشعارات"
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors"
          >
            <Bell className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-[9px] text-white font-black flex items-center justify-center">
              3
            </span>
          </Link>
        </div>

        <div className="w-px h-6 bg-slate-200 mx-1 hidden sm:block" />

        {/* بيانات مالك المتجر */}
        <Link
          href="/settings"
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <div className="text-left hidden md:block">
            <p className="text-[12.5px] font-black text-[#0F172A] group-hover:text-blue-600 transition-colors leading-none mb-1">
              {store?.store_name || 'اسم المتجر'}
            </p>
            <p className="text-[10px] font-bold text-slate-500">مالك المتجر</p>
          </div>
          <div className="relative">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-slate-100 group-hover:bg-blue-50 border border-slate-200 group-hover:border-blue-200 flex items-center justify-center text-base sm:text-lg font-black text-slate-700 transition-colors shadow-2xs">
              أ
            </div>
            <span className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
          </div>
        </Link>
      </div>
    </header>
  );
};