'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  ShoppingCart,
  Car,
  ChevronDown,
  Package,
  FileText,
  Heart,
  User,
  Wrench,
  LogOut,
  Menu,
  X,
  Check,
  Plus,
  LayoutDashboard,
  ShieldCheck,
  Search,
  LayoutGrid,
  Sparkles,
  Store,
  RotateCcw,
} from 'lucide-react';
import CartModal from '../layout/CartModal';
import { useDialog } from '../../Hooks/UseContext/useDialog';
import { useToast } from '../../Hooks/UseContext/useToast';
import { useLogicProduct_cart_Comonents } from '../../features/buyer/buyer-home/components/shared/ٍshared_Logic_cart_and_Products';

export interface LoggedInBuyerUser {
  id: number | string;
  full_name: string;
  phone: string;
  email?: string | null;
  user_Role?: 'customer' | 'seller' | 'workshop' | 'admin';
  user_role?: 'customer' | 'seller' | 'workshop' | 'admin';
}

interface GarageVehicleOption {
  id: string;
  label: string;
  engine: string;
  plateOrTag?: string;
}

interface BuyerNavLinkItem {
  id: string;
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const CUSTOMER_GARAGE_MOCK: GarageVehicleOption[] = [
  { id: 'veh-1', label: 'تويوتا كورولا 2021', engine: '1.8L بنزين' },
  { id: 'veh-2', label: 'تويوتا كامري 2018', engine: '2.5L 4-Cylinder' },
];

const WORKSHOP_BAYS_MOCK: GarageVehicleOption[] = [
  {
    id: 'bay-1',
    label: 'تويوتا هايلكس 2022',
    engine: '2.7L 2TR-FE',
    plateOrTag: 'رافعة 1 • عميل صالح',
  },
  {
    id: 'bay-2',
    label: 'هيونداي سنتافي 2019',
    engine: '2.4L GDI',
    plateOrTag: 'رافعة 2 • عميل مازن',
  },
  {
    id: 'bay-3',
    label: 'تويوتا برادو 2020',
    engine: '4.0L V6',
    plateOrTag: 'صيانة دورية',
  },
];

interface BuyerHeaderProps {
  user: LoggedInBuyerUser;
}

export default function BuyerHeader({ user }: BuyerHeaderProps) {
  const pathname = usePathname();
  const { cartCount } = useLogicProduct_cart_Comonents();
  const router = useRouter();
  const dialog = useDialog();
  const { toast } = useToast();

  const role = user.user_Role || user.user_role || 'customer';
  const isWorkshop = role === 'workshop';
  const isSeller = role === 'seller';

  // الصفحة الرئيسية المخصصة لكل فئة للعودة إليها عند الضغط من صفحة فرعية
  const defaultHomePath = isWorkshop ? '/workshops' : '/client';

  const vehiclesList = isWorkshop ? WORKSHOP_BAYS_MOCK : CUSTOMER_GARAGE_MOCK;

  // روابط التنقل المخصصة حسب نشاط المستخدم (تمرير سلس للأقسام + رابط الطلبات)
  const navLinks = useMemo<BuyerNavLinkItem[]>(
    () =>
      isWorkshop
        ? [
            { id: 'hero', href: '#hero', label: 'الرئيسية', icon: Search },
            {
              id: 'bulk-rfq',
              href: '#bulk-rfq',
              label: 'طلب تسعيرة جملة',
              icon: FileText,
              badge: 2,
            },
            {
              id: 'quotes',
              href: '#quotes',
              label: 'عروض الأسعار',
              icon: ShieldCheck,
            },
            {
              id: 'products',
              href: '#products',
              label: 'كتالوج الورش (B2B)',
              icon: Wrench,
            },
            {
              id: 'stores',
              href: '#stores',
              label: 'موردو الجملة',
              icon: Store,
            },
            {
              id: 'reorders',
              href: '#reorders',
              label: 'إعادة الطلب',
              icon: RotateCcw,
            },
            {
              id: 'orders-page',
              href: '/orders',
              label: 'طلبات الورشة',
              icon: Package,
              badge: 1,
            },
          ]
        : [
            { id: 'hero', href: '#hero', label: 'الرئيسية', icon: Search },
            {
              id: 'categories',
              href: '#categories',
              label: 'أقسام الصيانة',
              icon: LayoutGrid,
            },
            {
              id: 'products',
              href: '#products',
              label: 'تصفح القطع',
              icon: Car,
            },
            {
              id: 'kits',
              href: '#kits',
              label: 'باقات الصيانة',
              icon: Sparkles,
            },
            {
              id: 'stores',
              href: '#stores',
              label: 'أفضل المتاجر',
              icon: Store,
            },
            {
              id: 'rfq',
              href: '#rfq',
              label: 'اطلب تسعيرة',
              icon: FileText,
            },
            {
              id: 'orders-page',
              href: '/orders',
              label: 'طلباتي والتتبع',
              icon: Package,
              badge: 1,
            },
          ],
    [isWorkshop]
  );

  const [selectedVehicleId, setSelectedVehicleId] = useState<string>(
    vehiclesList[0]?.id ?? ''
  );
  const [activeSection, setActiveSection] = useState<string>('#hero');
  const [isGarageOpen, setIsGarageOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const headerBarRef = useRef<HTMLDivElement | null>(null);
  const garageRef = useRef<HTMLDivElement | null>(null);
  const profileRef = useRef<HTMLDivElement | null>(null);
  const isManualScrollingRef = useRef<boolean>(false);
  const scrollLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeVehicle =
    vehiclesList.find((v) => v.id === selectedVehicleId) ?? vehiclesList[0];

  // دالة التمرير السلس الاحترافي إلى القسم المطلوب مع تعويض ارتفاع الهيدر
  const handleSectionNavigation = useCallback(
    (
      href: string,
      e?: React.MouseEvent<HTMLAnchorElement, MouseEvent>
    ) => {
      setIsMobileMenuOpen(false);
      setIsGarageOpen(false);
      setIsProfileOpen(false);

      // إذا كان الرابط مسار صفحة مستقلة (مثل /orders) اترك Next Link يتنقل بشكل طبيعي
      if (!href.startsWith('#')) {
        return;
      }

      if (e) e.preventDefault();

      const targetId = href.substring(1);
      const targetElement = document.getElementById(targetId);

      // إذا كان القسم موجوداً في الصفحة الحالية: نفّذ التمرير السلس بدقة
      if (targetElement) {
        setActiveSection(href);

        // قفل مؤقت للـ Scroll Spy أثناء حركة التمرير السلس لمنع وميض التبويب النشط
        isManualScrollingRef.current = true;
        if (scrollLockTimerRef.current) {
          clearTimeout(scrollLockTimerRef.current);
        }
        scrollLockTimerRef.current = setTimeout(() => {
          isManualScrollingRef.current = false;
        }, 900);

        const stickyHeaderHeight =
          headerBarRef.current?.offsetHeight ??
          (window.innerWidth < 1024 ? 72 : 82);

        const elementTop = targetElement.getBoundingClientRect().top;
        const targetScrollY =
          elementTop + window.scrollY - stickyHeaderHeight - 10;

        window.scrollTo({
          top: Math.max(0, targetScrollY),
          behavior: 'smooth',
        });

        // تحديث وسم الرابط (Hash) في شريط العنوان دون إعادة تحميل الصفحة
        if (typeof window !== 'undefined') {
          window.history.replaceState(null, '', href);
        }
        return;
      }

      // إذا كان المستخدم في صفحة فرعية (/orders أو /garage): انتقل إلى صفحته الرئيسية مع وسم القسم
      setActiveSection(href);
      const homeTarget =
        pathname === '/' || pathname === '/client' || pathname === '/workshops'
          ? pathname
          : defaultHomePath;

      if (href === '#rfq') {
        router.push('/rfq');
      } else {
        router.push(`${homeTarget}${href}`);
      }
    },
    [defaultHomePath, pathname, router]
  );

  // استعادة المركبة المختارة مسبقاً من التخزين المحلي
  useEffect(() => {
    const savedVehId = localStorage.getItem('ghyar_active_vehicle_id');
    if (savedVehId && vehiclesList.some((v) => v.id === savedVehId)) {
      setSelectedVehicleId(savedVehId);
    } else if (vehiclesList[0]) {
      setSelectedVehicleId(vehiclesList[0].id);
    }
  }, [isWorkshop, vehiclesList]);

  // تنفيذ التمرير السلس تلقائياً عند الوصول من صفحة أخرى برابط يحتوي على #section
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const hash = window.location.hash;
    if (hash && navLinks.some((item) => item.href === hash)) {
      const timer = setTimeout(() => {
        handleSectionNavigation(hash);
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [pathname, navLinks, handleSectionNavigation]);

  // تتبع التمرير التلقائي (Scroll Spy) لتحديد القسم الظاهر حالياً على الشاشة
  useEffect(() => {
    const sectionLinks = navLinks.filter((item) => item.href.startsWith('#'));

    const handleScrollSpy = () => {
      if (isManualScrollingRef.current) return;

      const stickyHeaderHeight =
        headerBarRef.current?.offsetHeight ??
        (window.innerWidth < 1024 ? 72 : 82);
      const triggerPosition = window.scrollY + stickyHeaderHeight + 60;

      let currentMatchedHref = sectionLinks[0]?.href || '#hero';

      for (const link of sectionLinks) {
        const el = document.getElementById(link.id);
        if (!el) continue;

        const sectionTop = el.offsetTop;
        if (triggerPosition >= sectionTop) {
          currentMatchedHref = link.href;
        }
      }

      setActiveSection(currentMatchedHref);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [navLinks, pathname]);

  // إغلاق القوائم المنسدلة عند النقر خارجها أو الضغط على Escape أو تكبير الشاشة
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (garageRef.current && !garageRef.current.contains(e.target as Node)) {
        setIsGarageOpen(false);
      }
      if (
        profileRef.current &&
        !profileRef.current.contains(e.target as Node)
      ) {
        setIsProfileOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsGarageOpen(false);
        setIsProfileOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
      if (scrollLockTimerRef.current) {
        clearTimeout(scrollLockTimerRef.current);
      }
    };
  }, []);

  // إغلاق القوائم عند الانتقال لصفحة جديدة
  useEffect(() => {
    setIsGarageOpen(false);
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const handleSelectVehicle = (vehId: string) => {
    setSelectedVehicleId(vehId);
    localStorage.setItem('ghyar_active_vehicle_id', vehId);
    setIsGarageOpen(false);
    const chosen = vehiclesList.find((v) => v.id === vehId);
    if (chosen) {
      toast.info(
        `تم ضبط التوافق التلقائي على: ${chosen.label}`,
        isWorkshop ? 'مركبة الورشة النشطة' : 'مرآبي'
      );
    }
  };

  const handleLogout = async () => {
    setIsProfileOpen(false);
    setIsMobileMenuOpen(false);

    const confirmed = await dialog.confirm({
      title: 'تسجيل الخروج',
      message: 'هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك في منصة غيار؟',
      badge: user.full_name,
      variant: 'danger',
      confirmText: 'نعم، تسجيل الخروج',
      cancelText: 'إلغاء',
    });

    if (!confirmed) return;

    [
      'access_token',
      'current_user',
      'current_store',
      'current_workshop',
      'current_staff_role',
      'ghyar_merchant_session_v1',
      'ghyar_active_vehicle_id',
    ].forEach((k) => localStorage.removeItem(k));

    if (typeof document !== 'undefined') {
      document.cookie = 'ghyar_token=; path=/; max-age=0; SameSite=Lax';
      document.cookie = 'ghyar_role=; path=/; max-age=0; SameSite=Lax';
    }

    window.dispatchEvent(new Event('ghyar-auth-changed'));
    toast.info('تم تسجيل الخروج بنجاح', 'إلى اللقاء');
    router.replace('/login');
  };

  const firstLetter = (user.full_name || 'م').trim().charAt(0);

  return (
    <>
      <header
        dir="rtl"
        className="w-full bg-[#051C2C]/95 backdrop-blur-md border-b border-[#0E354F] sticky top-0 z-50 shadow-lg shadow-slate-950/15"
      >
        <div
          ref={headerBarRef}
          className="max-w-[1360px] mx-auto px-3.5 sm:px-6 h-[68px] sm:h-[76px] lg:h-[82px] flex items-center justify-between gap-2 sm:gap-3"
        >
          {/* ============================================================= */}
          {/* 1. اليمين: زر القائمة للجوال + الشعار + شارة الورشة إن وجدت   */}
          {/* ============================================================= */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((p) => !p)}
              aria-label="القائمة"
              className="lg:hidden w-10 h-10 rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5 text-[#FDE047]" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>

            <Link
              href="#hero"
              onClick={(e) => handleSectionNavigation('#hero', e)}
              className="flex items-center gap-2.5 group"
            >
              <div className="flex flex-col text-right">
                <div className="flex items-center gap-2">
                  <span className="text-[22px] sm:text-[25px] font-black text-white leading-none tracking-tight">
                    غِـيَـار
                  </span>
                  {isWorkshop && (
                    <span className="px-2 py-0.5 rounded-md bg-[#FDE047] text-[#0A1128] text-[9.5px] font-black tracking-wide">
                      B2B ورش
                    </span>
                  )}
                </div>
                <span className="text-[8px] sm:text-[9px] font-extrabold text-[#F59E0B] tracking-[0.13em] mt-1 uppercase">
                  {isWorkshop ? 'GHYAR WORKSHOP PRO' : 'GHYAR AUTO PARTS'}
                </span>
              </div>
            </Link>
          </div>

          {/* ============================================================= */}
          {/* 2. الوسط: روابط المشتري/الورشة للتنقل السلس بين الأقسام      */}
          {/* ============================================================= */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5 min-w-0">
            <nav
              aria-label="التنقل للمستخدم"
              className="flex items-center gap-1"
            >
              {navLinks.map((link) => {
                const isHashLink = link.href.startsWith('#');
                const isActive = isHashLink
                  ? (pathname === '/' ||
                      pathname === '/client' ||
                      pathname === '/workshops') &&
                    activeSection === link.href
                  : pathname === link.href;

                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleSectionNavigation(link.href, e)}
                    className={`relative px-2.5 xl:px-3.5 py-2 rounded-xl text-[12.5px] xl:text-[13.5px] flex items-center gap-1.5 transition-all whitespace-nowrap ${
                      isActive
                        ? 'bg-[#0B3552] text-white font-black'
                        : 'text-slate-200 hover:text-white hover:bg-[#08263A]/80 font-bold'
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="px-1.5 py-0.2 rounded-full bg-[#0057FF] text-white text-[10px] font-black">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute bottom-0 right-2.5 left-2.5 h-[3px] bg-[#38BDF8] rounded-t-full" />
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* ============================================================= */}
          {/* 3. اليسار: منتقي المرآب + السلة + قائمة الحساب                */}
          {/* ============================================================= */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            {/* زر العودة السريع للوحة التاجر إذا كان الحساب تاجراً */}
            {isSeller && (
              <Link
                href="/dashboard"
                className="hidden sm:inline-flex h-10 px-3.5 rounded-xl bg-[#FDE047] hover:bg-yellow-300 text-[#0A1128] text-xs font-black items-center gap-1.5 shadow-sm transition-colors"
              >
                <LayoutDashboard className="w-4 h-4" />
                <span>لوحة متجري</span>
              </Link>
            )}

            {/* منتقي المركبة النشطة من المرآب (يظهر في التابلت والحاسوب) */}
            {!isSeller && activeVehicle && (
              <div ref={garageRef} className="relative hidden md:block">
                <button
                  type="button"
                  onClick={() => setIsGarageOpen((p) => !p)}
                  className={`h-10 lg:h-[42px] px-3 rounded-xl border flex items-center gap-2 text-right transition-all cursor-pointer ${
                    isWorkshop
                      ? 'bg-[#0F2744] border-amber-400/40 hover:border-amber-400 text-white'
                      : 'bg-[#08263A] border-[#194B6B] hover:border-[#38BDF8] text-white'
                  }`}
                >
                  <div
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                      isWorkshop
                        ? 'bg-[#FDE047] text-[#0A1128]'
                        : 'bg-[#0057FF]/30 text-[#38BDF8]'
                    }`}
                  >
                    <Car className="w-4 h-4" />
                  </div>
                  <div className="max-w-[135px] xl:max-w-[160px]">
                    <span className="block text-[9.5px] font-extrabold text-slate-300 leading-none">
                      {isWorkshop ? 'مركبة الورشة النشطة' : 'مرآبي (سيارتي)'}
                    </span>
                    <span className="block text-[11.5px] font-black text-white truncate mt-0.5">
                      {activeVehicle.label}
                    </span>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                </button>

                {/* القائمة المنسدلة للمرآب */}
                {isGarageOpen && (
                  <div className="absolute left-0 mt-2 w-72 bg-white rounded-2xl border border-slate-200 shadow-2xl p-2 z-50 animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-3 py-1.5 border-b border-slate-100 mb-1 flex items-center justify-between">
                      <span className="text-[11px] font-black text-slate-500">
                        {isWorkshop
                          ? 'سيارات العملاء قيد الصيانة:'
                          : 'مركباتي المحفوظة:'}
                      </span>
                      <span className="text-[10px] font-extrabold text-emerald-600">
                        توافق تلقائي
                      </span>
                    </div>

                    <div className="space-y-1 max-h-60 overflow-y-auto">
                      {vehiclesList.map((veh) => {
                        const selected = veh.id === activeVehicle.id;
                        return (
                          <button
                            key={veh.id}
                            type="button"
                            onClick={() => handleSelectVehicle(veh.id)}
                            className={`w-full text-right px-3 py-2 rounded-xl transition-colors flex items-center justify-between gap-2 cursor-pointer ${
                              selected
                                ? 'bg-blue-50 text-[#0057FF]'
                                : 'hover:bg-slate-50 text-slate-700'
                            }`}
                          >
                            <div className="min-w-0">
                              <span className="block text-xs font-black truncate">
                                {veh.label}
                              </span>
                              <span className="block text-[10.5px] font-bold text-slate-400 truncate">
                                {veh.engine}
                                {veh.plateOrTag ? ` • ${veh.plateOrTag}` : ''}
                              </span>
                            </div>
                            {selected && (
                              <Check className="w-4 h-4 text-[#0057FF] shrink-0 stroke-[2.5]" />
                            )}
                          </button>
                        );
                      })}
                    </div>

                    <Link
                      href="/garage"
                      className="mt-1.5 pt-2 border-t border-slate-100 flex items-center justify-center gap-1.5 py-2 rounded-xl bg-slate-50 hover:bg-blue-50 text-[11.5px] font-black text-[#0057FF] transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>
                        {isWorkshop
                          ? 'إضافة سيارة عميل جديدة'
                          : 'إدارة مرآبي وإضافة سيارة'}
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            )}

            {/* زر السلة */}
            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label="سلة المشتريات"
              className="relative w-10 h-10 lg:w-[42px] lg:h-[42px] rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              <ShoppingCart className="w-4 h-4 sm:w-5 sm:h-5 text-slate-100" />
              <span className="absolute -top-1.5 -left-1.5 w-5 h-5 rounded-full bg-[#EF4444] text-white font-extrabold text-[10.5px] flex items-center justify-center shadow">
                {cartCount}
              </span>
            </button>

            {/* قائمة الحساب الشخصي / الورشة */}
            <div ref={profileRef} className="relative">
              <button
                type="button"
                onClick={() => setIsProfileOpen((p) => !p)}
                className="h-10 lg:h-[42px] pl-2.5 pr-2 rounded-xl bg-[#08263A] hover:bg-[#0B324C] border border-[#194B6B] flex items-center gap-2 text-white transition-colors cursor-pointer"
              >
                <div
                  className={`w-7 h-7 rounded-lg font-black text-xs flex items-center justify-center shrink-0 ${
                    isWorkshop
                      ? 'bg-[#FDE047] text-[#0A1128]'
                      : 'bg-[#0057FF] text-white'
                  }`}
                >
                  {firstLetter}
                </div>
                <div className="hidden sm:block text-right max-w-[110px]">
                  <span className="block text-[12px] font-black text-white truncate leading-none">
                    {user.full_name}
                  </span>
                  <span className="block text-[9.5px] font-bold text-sky-300 mt-0.5 leading-none">
                    {isWorkshop
                      ? 'ورشة معتمدة'
                      : isSeller
                      ? 'حساب تاجر'
                      : 'عميل مسجل'}
                  </span>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {isProfileOpen && (
                <div className="absolute left-0 mt-2 w-64 bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden z-50 animate-in fade-in zoom-in-95 duration-150">
                  {/* رأس البطاقة */}
                  <div className="bg-[#0A1128] text-white p-3.5">
                    <div className="flex items-center gap-2">
                      <p className="text-[13.5px] font-black truncate">
                        {user.full_name}
                      </p>
                      {isWorkshop && (
                        <ShieldCheck className="w-4 h-4 text-[#FDE047] shrink-0" />
                      )}
                    </div>
                    <p
                      dir="ltr"
                      className="text-[11px] font-bold text-slate-300 text-right mt-0.5"
                    >
                      {user.phone}
                    </p>
                  </div>

                  {/* روابط الحساب */}
                  <div className="p-1.5 space-y-0.5 text-[12.5px] font-bold text-slate-700">
                    {isSeller && (
                      <Link
                        href="/dashboard"
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-amber-50 text-amber-900 font-black hover:bg-amber-100"
                      >
                        <LayoutDashboard className="w-4 h-4 text-amber-600" />
                        <span>الانتقال إلى لوحة تحكم المتجر</span>
                      </Link>
                    )}

                    <Link
                      href="/orders"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-[#0057FF]"
                    >
                      <Package className="w-4 h-4 text-slate-400" />
                      <span>
                        {isWorkshop
                          ? 'طلبات الورشة والفواتير'
                          : 'طلباتي وتتبع الشحنات'}
                      </span>
                    </Link>

                    <Link
                      href="/rfq"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-[#0057FF]"
                    >
                      <FileText className="w-4 h-4 text-slate-400" />
                      <span>طلبات التسعير (RFQ)</span>
                    </Link>

                    <Link
                      href="/garage"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-[#0057FF]"
                    >
                      <Car className="w-4 h-4 text-slate-400" />
                      <span>
                        {isWorkshop ? 'مرآب سيارات العملاء' : 'مرآبي وسياراتي'}
                      </span>
                    </Link>

                    <Link
                      href="/favorites"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-[#0057FF]"
                    >
                      <Heart className="w-4 h-4 text-slate-400" />
                      <span>القطع المفضلة</span>
                    </Link>

                    <Link
                      href="/account"
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-50 hover:text-[#0057FF]"
                    >
                      <User className="w-4 h-4 text-slate-400" />
                      <span>
                        {isWorkshop
                          ? 'بيانات الورشة والرقم الضريبي'
                          : 'ملفي الشخصي والعناوين'}
                      </span>
                    </Link>

                    <div className="my-1 border-t border-slate-100" />

                    <button
                      type="button"
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-rose-600 hover:bg-rose-50 font-black transition-colors cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>تسجيل الخروج</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* =============================================================== */}
        {/* قائمة الهواتف والتابلت المنزلقة (< 1024px)                      */}
        {/* =============================================================== */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-[#062134] border-t border-[#0E354F] px-4 pt-3.5 pb-6 space-y-4 shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
            {/* اختيار السيارة في الهاتف */}
            {!isSeller && activeVehicle && (
              <div className="bg-[#092C44] border border-sky-400/20 rounded-2xl p-3 space-y-2">
                <span className="text-[11px] font-black text-sky-300 flex items-center gap-1.5">
                  <Car className="w-3.5 h-3.5 text-[#FDE047]" />
                  {isWorkshop
                    ? 'مركبة الورشة النشطة:'
                    : 'سيارتي النشطة للتوافق:'}
                </span>
                <select
                  aria-label="اختيار المركبة"
                  value={activeVehicle.id}
                  onChange={(e) => handleSelectVehicle(e.target.value)}
                  className="w-full h-10 rounded-xl bg-[#051C2C] border border-[#194B6B] px-3 text-xs font-black text-white outline-none"
                >
                  {vehiclesList.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label} ({v.engine})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* روابط التنقل والأقسام */}
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => {
                const Icon = link.icon;
                const isHashLink = link.href.startsWith('#');
                const active = isHashLink
                  ? (pathname === '/' ||
                      pathname === '/client' ||
                      pathname === '/workshops') &&
                    activeSection === link.href
                  : pathname === link.href;

                return (
                  <Link
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleSectionNavigation(link.href, e)}
                    className={`flex items-center justify-between px-4 py-3 rounded-xl text-[14px] transition-colors ${
                      active
                        ? 'bg-[#0B3552] text-white font-black border border-[#38BDF8]/40'
                        : 'text-slate-200 hover:bg-[#082940] font-bold'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-[#38BDF8]" />
                      <span>{link.label}</span>
                    </div>
                    {link.badge && (
                      <span className="px-2 py-0.5 rounded-full bg-[#0057FF] text-white text-[10.5px] font-black">
                        {link.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>

            <button
              type="button"
              onClick={handleLogout}
              className="w-full h-11 rounded-xl bg-rose-500/15 border border-rose-400/30 text-rose-200 text-xs font-black flex items-center justify-center gap-2 cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>تسجيل الخروج</span>
            </button>
          </div>
        )}
      </header>

      <CartModal isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}