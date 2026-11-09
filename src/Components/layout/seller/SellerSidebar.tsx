'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  ShoppingCart, Search, Package, Warehouse, TrendingUp, 
  CreditCard, BarChart3, Store, Bell, Settings, ShieldCheck, LogOut 
} from 'lucide-react';

const SIDEBAR_LINKS = [
  { id: 'orders', label: 'الطلبات', icon: ShoppingCart, href: '/orders' },
  { id: 'requests', label: 'طلبات العملاء', icon: Search, href: '/requests' },
  { id: 'products', label: 'المنتجات', icon: Package, href: '/products' },
  { id: 'inventory', label: 'المخزون', icon: Warehouse, href: '/inventory' },
  { id: 'sales', label: 'المبيعات', icon: TrendingUp, href: '/sales' },
  { id: 'dues', label: 'المستحقات', icon: CreditCard, href: '/dues' },
  { id: 'reports', label: 'التقارير والتحليلات', icon: BarChart3, href: '/reports' },
  { id: 'store', label: 'المتجر', icon: Store, href: '/store' },
  { id: 'notifications', label: 'الإشعارات', icon: Bell, href: '/notifications', badge: 5 },
  { id: 'settings', label: 'الإعدادات', icon: Settings, href: '/settings' },
  { id: 'security', label: 'الأمان والحساب', icon: ShieldCheck, href: '/security' },
];

export const SellerSidebar = () => {
  const pathname = usePathname();

  return (
    <aside className="w-[260px] bg-[#0A192F] flex flex-col h-full shrink-0 shadow-xl z-20 overflow-y-auto custom-scrollbar">
      
      {/* الشعار */}
      <div className="h-[72px] flex items-center justify-center border-b border-white/10 px-6 sticky top-0 bg-[#0A192F] z-10">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500/50">
            <Settings className="w-5 h-5 text-yellow-500" />
          </div>
          <span className="text-[22px] font-black text-white tracking-wider">غِـيَـار</span>
        </div>
      </div>

      {/* الروابط */}
      <nav className="flex-1 py-4 px-4 space-y-1">
        {SIDEBAR_LINKS.map((link) => {
          const isActive = pathname.includes(link.href) || (pathname === '/dashboard' && link.id === 'orders'); // للتبسيط
          const Icon = link.icon;
          
          return (
            <Link
              key={link.id}
              href={link.href}
              className={`flex items-center justify-between px-4 py-2.5 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-yellow-400 text-[#0A192F] font-black shadow-md' 
                  : 'text-slate-300 hover:bg-white/5 hover:text-white font-bold'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#0A192F]' : 'text-slate-400 group-hover:text-white'}`} />
                <span className="text-[13px]">{link.label}</span>
              </div>
              {link.badge && (
                <span className={`w-5 h-5 flex items-center justify-center rounded-full text-[10px] font-black ${
                  isActive ? 'bg-[#0A192F] text-yellow-400' : 'bg-red-500 text-white'
                }`}>
                  {link.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* القسم السفلي: مستوى الثقة وتسجيل الخروج */}
      <div className="p-4 mt-auto sticky bottom-0 bg-[#0A192F] border-t border-white/5">
        <div className="bg-white/5 rounded-xl p-4 mb-3 border border-white/10">
          <div className="flex justify-between items-center mb-2">
            <span className="text-white font-bold text-xs">مستوى الثقة</span>
            <span className="text-yellow-400 text-xs font-black flex items-center gap-1">
              ممتاز <ShieldCheck className="w-3 h-3 fill-yellow-400" />
            </span>
          </div>
          <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-l from-yellow-400 to-orange-500 w-[95%] rounded-full" />
          </div>
          <div className="text-left mt-1">
            <span className="text-[10px] text-slate-400 font-bold">95%</span>
          </div>
        </div>
        <button className="flex items-center gap-3 px-4 py-2.5 w-full text-slate-300 hover:text-white font-bold text-xs transition-colors rounded-xl border border-white/10 hover:bg-white/5">
          <LogOut className="w-4 h-4" />
          تسجيل الخروج
        </button>
      </div>
    </aside>
  );
};