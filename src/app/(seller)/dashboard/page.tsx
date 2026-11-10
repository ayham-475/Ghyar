import React from 'react';
import { PromoCard } from '../../../features/seller/dashboard/components/PromoCard';
import { StatCard } from '../../../features/seller/dashboard/components/StatCard';
import { RecentNotifications } from '../../../features/seller/dashboard/components/RecentNotifications';
import { TopSellingProducts } from '../../../features/seller/dashboard/components/TopSellingProducts';
import { RecentOrders } from '../../../features/seller/dashboard/components/RecentOrders';
import { SalesLineChart, OrderStatusPieChart } from '../../../features/seller/DashboardCharts';
import { ShoppingBag, Package, Wallet, ChevronDown ,ShoppingCart} from 'lucide-react';

export default function SellerDashboardPage() {
  return (
    <div className="space-y-4 max-w-[1400px] mx-auto pb-6" dir="rtl">
      
      <div dir="rtl" className="flex flex-col lg:flex-row gap-4 w-full p-4 font-sans bg-white">
      
      {/* 1. الرصيد المتاح */}
      <StatCard 
        title="الرصيد المتاح" 
        value="785,500" 
        unit="ريال يمني" 
        bg="bg-[#FFF4E5]" 
        icon={<Wallet className="w-8 h-8 text-[#F97316]" fill="currentColor" />} 
        hasCoins={true}
      />

      {/* 2. المنتجات النشطة */}
      <StatCard 
        title="المنتجات النشطة" 
        value="368" 
        unit="منتج" 
        trend="5.7%" 
        bg="bg-[#F5F3FF]" 
        trendColor="bg-[#E9D5FF] text-[#7E22CE]" 
        icon={<Package className="w-8 h-8 text-[#A855F7]" fill="currentColor" />} 
      />

      {/* 3. عدد الطلبات */}
      <StatCard 
        title="عدد الطلبات" 
        value="245" 
        unit="طلب" 
        trend="18.2%" 
        bg="bg-[#ECFDF5]" 
        trendColor="bg-[#BBF7D0] text-[#15803D]" 
        icon={<ShoppingCart className="w-8 h-8 text-[#22C55E]" fill="currentColor" />} 
      />

      {/* 4. إجمالي المبيعات */}
      <StatCard 
        title="إجمالي المبيعات" 
        value="1,250,000" 
        unit="ريال يمني" 
        trend="12.5%" 
        bg="bg-[#EFF6FF]" 
        trendColor="bg-[#BAE6FD] text-[#0369A1]" 
        icon={<ShoppingBag className="w-8 h-8 text-[#3B82F6]" fill="currentColor" />} 
      />

      {/* 5. بطاقة الإعلان الترويجية */}
      <PromoCard />

    </div>

      {/* الصف الأوسط: الإشعارات + الرسم الخطي + الرسم الدائري */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        
      
        {/* حالة الطلبات الرسم الدائري (يسار) - 3 أعمدة */}
        <div className="lg:col-span-3 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm h-[340px] flex flex-col">
          <h3 className="text-[15px] font-black text-[#0F172A] text-left mb-2">حالة الطلبات</h3>
          <div className="flex-1 flex flex-col justify-center">
            <OrderStatusPieChart />
            {/* Legend مطابق للصورة */}
            <div className="mt-4 space-y-2.5 px-4">
              {[
                { label: 'جديدة', value: 45, color: 'bg-blue-600' },
                { label: 'قيد التجهيز', value: 62, color: 'bg-orange-500' },
                { label: 'جاهزة للتسليم', value: 48, color: 'bg-emerald-500' },
                { label: 'مكتملة', value: 90, color: 'bg-[#0F172A]' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-[11px] font-black text-slate-700">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${item.color}`}></span>
                    {item.label}
                  </div>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* رسم المبيعات الخطي (وسط) - 6 أعمدة */}
        <div className="lg:col-span-6 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm h-[340px] flex flex-col">
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-[15px] font-black text-[#0F172A]">مبيعات المتجر خلال آخر 30 يوم</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-[11px] font-bold text-slate-600 bg-slate-50">
              آخر 30 يوم <ChevronDown className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex-1 -mr-4">
            <SalesLineChart />
          </div>
        </div>

  {/* أحدث الإشعارات (يمين) - 3 أعمدة */}
        <div className="lg:col-span-3">
          <RecentNotifications />
        </div>

      </div>

      {/* الصف السفلي: أكثر المنتجات مبيعاً + أحدث الطلبات */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <RecentOrders />
        <TopSellingProducts />
      </div>

    </div>
  );
}