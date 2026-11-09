'use client';

import React from 'react';
import { Search, Bell, MessageSquare, ExternalLink } from 'lucide-react';

export const SellerHeader = () => {
  return (
    <header className="h-[72px] bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-10 shadow-sm">
      
      {/* عنوان اللوحة */}
      <h2 className="text-[17px] font-black text-[#0F172A] hidden sm:block">لوحة تحكم المتجر</h2>
      
      {/* شريط البحث المتقدم */}
      <div className="flex-1 max-w-[480px] mx-4 sm:mx-8">
        <div className="relative group">
          <input 
            type="text" 
            placeholder="ابحث برقم الطلب، اسم العميل، أو المنتج..." 
            className="w-full h-11 pr-11 pl-16 rounded-full border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 outline-none text-xs font-bold transition-all text-slate-700 shadow-inner"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-4 top-3.5 group-focus-within:text-blue-500 transition-colors" />
          <div className="absolute left-1.5 top-1.5 bg-white border border-slate-200 rounded-full px-3 py-1 flex items-center shadow-sm">
            <span className="text-[10px] font-black text-slate-400 tracking-wider">Ctrl+K</span>
          </div>
        </div>
      </div>

      {/* الأدوات وبيانات المستخدم */}
      <div className="flex items-center gap-4">
        
        {/* زر زيارة المتجر */}
        <a href="#" target="_blank" className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors border border-blue-100">
          <ExternalLink className="w-3.5 h-3.5" />
          زيارة المتجر
        </a>

        {/* الإشعارات والرسائل */}
        <div className="flex items-center gap-2">
          <button className="relative w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors">
            <MessageSquare className="w-4 h-4" />
          </button>
          <button className="relative w-9 h-9 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-600 transition-colors">
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 rounded-full border-2 border-white text-[9px] text-white font-black flex items-center justify-center">3</span>
          </button>
        </div>
        
        <div className="w-px h-6 bg-slate-200 mx-2 hidden sm:block"></div>
        
        {/* بيانات المستخدم */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="text-left hidden sm:block">
            <p className="text-[13px] font-black text-[#0F172A] leading-none mb-1">أحمد محمد العريفي</p>
            <p className="text-[10px] font-bold text-slate-500">مالك المتجر</p>
          </div>
          <div className="relative">
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-lg font-black text-slate-600 shadow-sm">
              أ
            </div>
            <span className="absolute bottom-0 left-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white"></span>
          </div>
        </div>

      </div>
    </header>
  );
};