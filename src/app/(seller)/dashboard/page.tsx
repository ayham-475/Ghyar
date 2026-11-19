'use client';

import React, { useState } from 'react';
import { PromoCard } from '../../../features/seller/dashboard/components/PromoCard';
import { StatCard } from '../../../features/seller/dashboard/components/StatCard';
import { RecentNotifications } from '../../../features/seller/dashboard/components/RecentNotifications';
import { TopSellingProducts } from '../../../features/seller/dashboard/components/TopSellingProducts';
import { RecentOrders } from '../../../features/seller/dashboard/components/RecentOrders';
import {
  SalesLineChart,
  OrderStatusPieChart,
} from '../../../features/seller/DashboardCharts';
import {
  ShoppingBag,
  Package,
  Wallet,
  ChevronDown,
  ShoppingCart,
} from 'lucide-react';

export default function SellerDashboardPage() {
  const [salesPeriod, setSalesPeriod] = useState<'7d' | '30d' | '90d'>('30d');

  const orderStatusLegend = [
    { label: 'جديدة', value: 45, color: 'bg-blue-600' },
    { label: 'قيد التجهيز', value: 62, color: 'bg-orange-500' },
    { label: 'جاهزة للتسليم', value: 48, color: 'bg-emerald-500' },
    { label: 'مكتملة', value: 90, color: 'bg-[#0F172A]' },
  ];

  return (
    <div
      className="space-y-3.5 sm:space-y-4 max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 pt-3 sm:pt-4 pb-24 lg:pb-8"
      dir="rtl"
    >
      {/* ================================================================= */}
      {/* الصف العلوي: 4 بطاقات مدمجة (2×2 في الهاتف) + شريط الترويج       */}
      {/* ================================================================= */}
      <div className="bg-white rounded-2xl sm:rounded-[24px] border border-slate-100 shadow-2xs p-2.5 sm:p-4 font-sans">
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-12 gap-2.5 sm:gap-3.5 items-stretch">
          <div className="xl:col-span-2">
            <StatCard
              title="الرصيد المتاح"
              value="785,500"
              unit="ريال يمني"
              bg="bg-[#FFF4E5]"
              icon={
                <Wallet
                  className="w-8 h-8 text-[#F97316]"
                  fill="currentColor"
                />
              }
              hasCoins={true}
            />
          </div>

          <div className="xl:col-span-2">
            <StatCard
              title="المنتجات النشطة"
              value="368"
              unit="منتج"
              trend="5.7%"
              bg="bg-[#F5F3FF]"
              trendColor="bg-[#E9D5FF] text-[#7E22CE]"
              icon={
                <Package
                  className="w-8 h-8 text-[#A855F7]"
                  fill="currentColor"
                />
              }
            />
          </div>

          <div className="xl:col-span-2">
            <StatCard
              title="عدد الطلبات"
              value="245"
              unit="طلب"
              trend="18.2%"
              bg="bg-[#ECFDF5]"
              trendColor="bg-[#BBF7D0] text-[#15803D]"
              icon={
                <ShoppingCart
                  className="w-8 h-8 text-[#22C55E]"
                  fill="currentColor"
                />
              }
            />
          </div>

          <div className="xl:col-span-2">
            <StatCard
              title="إجمالي المبيعات"
              value="1,250,000"
              unit="ريال يمني"
              trend="12.5%"
              bg="bg-[#EFF6FF]"
              trendColor="bg-[#BAE6FD] text-[#0369A1]"
              icon={
                <ShoppingBag
                  className="w-8 h-8 text-[#3B82F6]"
                  fill="currentColor"
                />
              }
            />
          </div>

          <div className="col-span-2 md:col-span-4 xl:col-span-4">
            <PromoCard />
          </div>
        </div>
      </div>

      {/* ================================================================= */}
      {/* الصف الأوسط: رسم المبيعات + حالة الطلبات + الإشعارات              */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-3.5 sm:gap-4">
        {/* رسم المبيعات الخطي: يظهر مباشرة تحت المؤشرات في الهاتف */}
        <div className="order-first xl:order-none md:col-span-2 xl:col-span-6 bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-2xs xl:h-[360px] flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <h3 className="text-[14px] sm:text-[15px] font-black text-[#0F172A]">
              مبيعات المتجر خلال الفترة
            </h3>

            <div className="relative">
              <select
                aria-label="الفترة الزمنية"
                value={salesPeriod}
                onChange={(e) => setSalesPeriod(e.target.value as any)}
                className="appearance-none pl-7 pr-3 py-1 rounded-xl border border-slate-200 text-[11px] font-extrabold text-slate-700 bg-slate-50 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="7d">آخر 7 أيام</option>
                <option value="30d">آخر 30 يوم</option>
                <option value="90d">آخر 3 أشهر</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-slate-500 pointer-events-none absolute left-2 top-2" />
            </div>
          </div>

          <div className="flex-1 w-full overflow-hidden">
            <SalesLineChart />
          </div>
        </div>

        {/* حالة الطلبات (الرسم الدائري) */}
        <div className="md:col-span-1 xl:col-span-3 bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-2xs xl:h-[360px] flex flex-col">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-[14px] sm:text-[15px] font-black text-[#0F172A]">
              حالة الطلبات
            </h3>
            <span className="text-[11px] font-extrabold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-full">
              245 طلب
            </span>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            <OrderStatusPieChart />

            <div className="mt-2 grid grid-cols-2 md:grid-cols-1 gap-2 px-1">
              {orderStatusLegend.map((item, idx) => (
                <div
                  key={idx}
                  className="flex justify-between items-center text-[11px] font-black text-slate-700 bg-slate-50 md:bg-transparent px-2.5 py-1.5 md:p-0 rounded-lg"
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full ${item.color}`} />
                    <span>{item.label}</span>
                  </div>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* أحدث الإشعارات */}
        <div className="md:col-span-1 xl:col-span-3">
          <RecentNotifications />
        </div>
      </div>

      {/* ================================================================= */}
      {/* الصف السفلي: أحدث الطلبات + أكثر المنتجات مبيعاً                   */}
      {/* ================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5 sm:gap-4">
        <RecentOrders />
        <TopSellingProducts />
      </div>
    </div>
  );
}