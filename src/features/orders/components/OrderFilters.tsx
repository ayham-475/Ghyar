'use client';

import React, { useState, useMemo } from 'react';
import { ChevronDown, Filter, X } from 'lucide-react';
import { OrdersTable } from './OrdersTable'; // تأكد من مسار الاستيراد الصحيح للجدول
import { Order } from '../types'; // تأكد من مسار الأنواع

// المكون الأب الذي يجمع الفلاتر والجدول لتتم الفلترة فورياً في المتصفح
export const OrdersDashboard = ({ initialOrders }: { initialOrders: Order[] }) => {
  // 1. حالة الفلاتر المحلية
  const [filters, setFilters] = useState({
    status: 'الكل',
    date: 'الكل',
    delivery: 'الكل',
    payment: 'الكل',
  });
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // 2. محرك الفلترة الذكي (يحدث البيانات فوراً عند تغيير أي فلتر)
  const filteredOrders = useMemo(() => {
    let result = [...initialOrders];

    // فلترة حالة الطلب
    if (filters.status !== 'الكل') {
      result = result.filter((o) => o.status === filters.status);
    }

    // فلترة الاستلام
    if (filters.delivery !== 'الكل') {
      if (filters.delivery === 'توصيل واستلام') {
        result = result.filter((o) => o.deliveryType.includes('توصيل'));
      } else if (filters.delivery === 'استلام من المتجر') {
        result = result.filter((o) => o.deliveryType === 'استلام من المتجر');
      }
    }

    // فلترة الدفع
    if (filters.payment !== 'الكل') {
      if (filters.payment === 'مدفوع') result = result.filter((o) => o.paymentType === 'paid');
      if (filters.payment === 'عند الاستلام') result = result.filter((o) => o.paymentType === 'cod');
    }

    // الترتيب (حسب رقم الطلب كمثال تقريبي للأحدث/الأقدم)
    result.sort((a, b) => {
      if (sortOrder === 'desc') return a.subOrderId < b.subOrderId ? 1 : -1;
      return a.subOrderId > b.subOrderId ? 1 : -1;
    });

    return result;
  }, [initialOrders, filters, sortOrder]);

  const hasActiveFilters = Object.values(filters).some(val => val !== 'الكل');

  const clearFilters = () => {
    setFilters({ status: 'الكل', date: 'الكل', delivery: 'الكل', payment: 'الكل' });
  };

  return (
    <div className="space-y-6">
      {/* 3. شريط الفلاتر */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-4 flex-1">
          <FilterSelect
            label="حالة الطلب:"
            options={['الكل', 'جديد', 'قيد التجهيز', 'جاهز للتسليم', 'مكتمل', 'ملغي']}
            value={filters.status}
            onChange={(val) => setFilters({ ...filters, status: val })}
          />
          <FilterSelect
            label="التاريخ:"
            options={['الكل', 'هذا الشهر', 'الشهر الماضي']}
            value={filters.date}
            onChange={(val) => setFilters({ ...filters, date: val })}
          />
          <FilterSelect
            label="الاستلام:"
            options={['الكل', 'توصيل واستلام', 'استلام من المتجر']}
            value={filters.delivery}
            onChange={(val) => setFilters({ ...filters, delivery: val })}
          />
          <FilterSelect
            label="الدفع:"
            options={['الكل', 'مدفوع', 'عند الاستلام']}
            value={filters.payment}
            onChange={(val) => setFilters({ ...filters, payment: val })}
          />

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-1 px-3 py-1.5 text-[11px] font-black text-red-500 bg-red-50 border border-red-100 rounded-lg hover:bg-red-100 transition-colors"
            >
              <X className="w-3 h-3" /> مسح الفلاتر
            </button>
          )}
        </div>

        {/* قسم الترتيب */}
        <div className="flex items-center gap-2 md:border-r border-slate-200 md:pr-4 pt-2 md:pt-0 border-t md:border-t-0 mt-2 md:mt-0">
          <span className="text-xs font-bold text-slate-500">ترتيب:</span>
          <button
            onClick={() => setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors border ${
              sortOrder === 'asc'
                ? 'bg-[#0057FF] text-white border-[#0057FF] shadow-sm'
                : 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
            }`}
          >
            <Filter className="w-3.5 h-3.5" />
            {sortOrder === 'asc' ? 'الأقدم أولاً' : 'الأحدث أولاً'}
          </button>
        </div>
      </div>

      {/* 4. إرسال البيانات المفلترة للجدول */}
      <OrdersTable orders={filteredOrders} totalOrdersCount={initialOrders.length} />
    </div>
  );
};

// المكون المساعد الخاص بالقوائم المنسدلة
interface FilterSelectProps {
  label: string;
  options: string[];
  value: string;
  onChange: (val: string) => void;
}

const FilterSelect = ({ label, options, value, onChange }: FilterSelectProps) => (
  <div className="flex items-center gap-2">
    <span className="text-xs font-bold text-slate-500">{label}</span>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs font-bold text-[#0F172A] outline-none focus:border-[#0057FF] min-w-[100px] cursor-pointer transition-colors"
      >
        {options.map((opt, i) => (
          <option key={i} value={opt}>{opt}</option>
        ))}
      </select>
      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
    </div>
  </div>
);