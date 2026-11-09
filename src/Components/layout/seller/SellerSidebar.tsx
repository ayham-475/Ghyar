'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  Home, ShoppingCart, Search, Package, Warehouse, TrendingUp, 
  Wallet, BarChart2, Store, Bell, Settings, ShieldCheck, LogOut,
  Award
} from 'lucide-react';

// قائمة الروابط
const SIDEBAR_LINKS = [
  { id: 'dashboard', label: 'الرئيسية', icon: Home, href: '/dashboard' },
  { id: 'orders', label: 'الطلبات', icon: ShoppingCart, href: '/orders' },
  { id: 'customer-requests', label: 'طلبات العملاء', icon: Search, href: '/#' },
  { id: 'products', label: 'المنتجات', icon: Package, href: '/#' },
  { id: 'inventory', label: 'المخزون', icon: Warehouse, href: '/seller/inventory' },
  { id: 'sales', label: 'المبيعات', icon: TrendingUp, href: '/seller/sales' },
  { id: 'dues', label: 'المستحقات', icon: Wallet, href: '/seller/dues' },
  { id: 'reports', label: 'التقارير والتحليلات', icon: BarChart2, href: '/seller/reports' },
  { id: 'store', label: 'المتجر', icon: Store, href: '/seller/store' },
  { id: 'notifications', label: 'الإشعارات', icon: Bell, href: '/seller/notifications', badge: 5 },
  { id: 'settings', label: 'الإعدادات', icon: Settings, href: '/seller/settings' },
  { id: 'security', label: 'الأمان والحساب', icon: ShieldCheck, href: '/seller/security' },
];

export const SellerSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] bg-[#0A1128] flex flex-col h-full shrink-0 shadow-2xl z-20 overflow-y-auto custom-scrollbar border-l border-white/5" dir="rtl">
      
      {/* قسم الشعار */}
      <div className="h-24 flex flex-col items-center justify-center sticky top-0 bg-[#0A1128] z-10 pt-4 pb-2">
        <div className="flex items-center gap-3">
          <div className="text-right">
            <h1 className="text-[28px] font-black text-white leading-none tracking-wider mb-1">غِـيَـار</h1>
            <p className="text-[10px] font-black text-yellow-500 uppercase tracking-widest">Ghyar Auto Parts</p>
          </div>
          {/* دائرة الشعار المزخرفة */}
          <div className="w-12 h-12 rounded-full border-2 border-blue-500/30 flex items-center justify-center relative">
            <div className="w-10 h-10 rounded-full border border-dashed border-yellow-500 flex items-center justify-center bg-blue-900/20">
               <div className="w-6 h-3 bg-yellow-500 rounded-t-full mt-1"></div>
            </div>
            {/* النقاط المحيطة */}
            <div className="absolute top-1 right-2 w-1 h-1 bg-blue-400 rounded-full"></div>
            <div className="absolute bottom-1 left-2 w-1 h-1 bg-blue-400 rounded-full"></div>
            <div className="absolute top-1/2 -left-1 w-1 h-1 bg-yellow-400 rounded-full"></div>
            <div className="absolute top-1/2 -right-1 w-1 h-1 bg-yellow-400 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* قائمة الروابط */}
      <nav className="flex-1 py-4 px-4 space-y-1.5">
        {SIDEBAR_LINKS.map((link) => {
          // التحقق مما إذا كان الرابط الحالي نشطاً
          const isActive = pathname === link.href || (pathname.startsWith('/seller') && link.id === 'dashboard' && pathname === '/seller/dashboard');
          const Icon = link.icon;
          
          return (
            <Link
              key={link.id}
              href={link.href}
              className={`flex items-center justify-between px-4 py-3 rounded-[10px] transition-all duration-200 group ${
                isActive 
                  ? 'bg-[#FDE047] text-[#0A1128] font-black shadow-lg shadow-yellow-500/10' 
                  : 'text-white font-bold hover:bg-white/5 hover:text-yellow-400'
              }`}
            >
              <div className="flex items-center gap-3.5">
                <Icon className={`w-5 h-5 ${isActive ? 'text-[#0A1128]' : 'text-slate-300 group-hover:text-yellow-400'}`} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[14px]">{link.label}</span>
              </div>
              {link.badge && (
                <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[11px] font-black ${
                  isActive ? 'bg-[#0A1128] text-yellow-400' : 'bg-red-500 text-white'
                }`}>
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* القسم السفلي: مستوى الثقة وتسجيل الخروج */}
      <div className="p-4 mt-auto sticky bottom-0 bg-[#0A1128] pt-2">
        {/* بطاقة مستوى الثقة */}
        <div className="bg-[#111A3A] rounded-xl p-4 mb-3 border border-white/5 shadow-inner">
          <div className="flex justify-between items-start mb-3">
            <div>
              <span className="block text-white font-bold text-[13px] mb-0.5">مستوى الثقة</span>
              <span className="block text-yellow-400 text-[13px] font-black">ممتاز</span>
            </div>
            <Award className="w-8 h-8 text-yellow-500 fill-yellow-500/20" strokeWidth={1.5} />
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-[#0A1128] rounded-full overflow-hidden border border-white/5">
              <div className="h-full bg-gradient-to-l from-yellow-400 to-orange-500 w-[95%] rounded-full shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
            </div>
            <span className="text-[12px] text-white font-black">95%</span>
          </div>
        </div>

        {/* زر تسجيل الخروج */}
        <button className="flex items-center justify-center gap-2 px-4 py-3 w-full text-white font-bold text-[14px] transition-colors rounded-xl border border-white/10 bg-[#111A3A] hover:bg-white/10 hover:border-white/20">
          تسجيل الخروج
          <LogOut className="w-4 h-4 ml-1" />
        </button>
      </div>
      
    </aside>
  );
};