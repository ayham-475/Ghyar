'use client';

import React, { useState, useMemo } from 'react';
import {
  ChevronDown,
  ArrowUpDown,
  X,
  Search,
} from 'lucide-react';
import { OrdersTable } from './OrdersTable';
import { OrderStatCard } from './OrderStatCard';
import { Order, OrderStats } from '../types';

interface OrdersDashboardProps {
  initialOrders: Order[];
  stats?: OrderStats;
}

export const OrdersDashboard = ({
  initialOrders,
  stats,
}: OrdersDashboardProps) => {
  // حساب الإحصائيات تلقائياً في حال لم تُمرر من الصفحة الأب
  const computedStats = useMemo<OrderStats>(() => {
    if (stats) return stats;
    return {
      total: initialOrders.length,
      new: initialOrders.filter((o) => o.order_status === 'pending').length,
      processing: initialOrders.filter((o) => o.order_status === 'confirmed')
        .length,
      ready: initialOrders.filter((o) => o.order_status === 'shipped').length,
      completed: initialOrders.filter((o) => o.order_status === 'delivered')
        .length,
    };
  }, [initialOrders, stats]);

  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    delivery: 'all',
    paymentMethod: 'all',
  });
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // محرك الفلترة والبحث الفوري
  const filteredOrders = useMemo(() => {
    let result = [...initialOrders];

    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      result = result.filter(
        (o) =>
          o.order_code.toLowerCase().includes(q) ||
          `q-${o.quote_id}`.includes(q) ||
          String(o.user_id).includes(q) ||
          (o.delivery_address || '').toLowerCase().includes(q)
      );
    }

    if (filters.status !== 'all') {
      result = result.filter((o) => o.order_status === filters.status);
    }

    if (filters.delivery !== 'all') {
      result = result.filter((o) => o.fulfillment_type === filters.delivery);
    }

    if (filters.paymentMethod !== 'all') {
      result = result.filter((o) => o.payment_method === filters.paymentMethod);
    }

    result.sort((a, b) => {
      if (sortOrder === 'desc') return a.id < b.id ? 1 : -1;
      return a.id > b.id ? 1 : -1;
    });

    return result;
  }, [initialOrders, searchQuery, filters, sortOrder]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    Object.values(filters).some((val) => val !== 'all');

  const clearFilters = () => {
    setSearchQuery('');
    setFilters({ status: 'all', delivery: 'all', paymentMethod: 'all' });
  };

  return (
    <div className="space-y-4 sm:space-y-5" dir="rtl">
      {/* 1. بطاقات الإحصائيات التفاعلية: شريط أفقي مدمج في الجوال وشبكة في التابلت والحاسوب */}
      <div className="flex sm:grid sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3.5 overflow-x-auto pb-1 sm:pb-0 snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <OrderStatCard
          title="جميع الطلبات"
          value={computedStats.total}
          unit="طلب"
          percentage="100%"
          subtext="عرض الكل"
          isActive={filters.status === 'all'}
          borderColor="border-blue-500"
          dotColor="bg-blue-500"
          onClick={() => setFilters({ ...filters, status: 'all' })}
        />
        <OrderStatCard
          title="طلبات جديدة"
          value={computedStats.new}
          unit="طلب"
          subBadge={{
            label: 'بانتظار التأكيد',
            bg: 'bg-blue-50',
            text: 'text-blue-600',
          }}
          isActive={filters.status === 'pending'}
          borderColor="border-blue-500"
          dotColor="bg-blue-500"
          onClick={() => setFilters({ ...filters, status: 'pending' })}
        />
        <OrderStatCard
          title="قيد التجهيز"
          value={computedStats.processing}
          unit="طلب"
          subBadge={{
            label: 'جاري التحضير',
            bg: 'bg-orange-50',
            text: 'text-orange-600',
          }}
          isActive={filters.status === 'confirmed'}
          borderColor="border-orange-500"
          dotColor="bg-orange-500"
          onClick={() => setFilters({ ...filters, status: 'confirmed' })}
        />
        <OrderStatCard
          title="جاهزة للتسليم"
          value={computedStats.ready}
          unit="طلب"
          subBadge={{
            label: 'بانتظار المندوب',
            bg: 'bg-purple-50',
            text: 'text-purple-600',
          }}
          isActive={filters.status === 'shipped'}
          borderColor="border-purple-500"
          dotColor="bg-purple-500"
          onClick={() => setFilters({ ...filters, status: 'shipped' })}
        />
        <OrderStatCard
          title="طلبات مكتملة"
          value={computedStats.completed}
          unit="طلب"
          subBadge={{
            label: 'تم التسليم',
            bg: 'bg-emerald-50',
            text: 'text-emerald-600',
          }}
          isActive={filters.status === 'delivered'}
          borderColor="border-emerald-500"
          dotColor="bg-emerald-500"
          onClick={() => setFilters({ ...filters, status: 'delivered' })}
        />
      </div>

      {/* 2. شريط البحث والفلاتر المدمج */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3 sm:p-4 shadow-2xs space-y-3 lg:space-y-0 lg:flex lg:items-center lg:justify-between lg:gap-3">
        {/* حقل البحث السريع */}
        <div className="relative w-full lg:w-[270px] shrink-0">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث برقم الطلب، التسعيرة، أو العنوان..."
            className="w-full h-10 pr-9 pl-8 rounded-xl bg-slate-50 border border-slate-200 text-xs font-bold text-[#0F172A] placeholder:text-slate-400 focus:bg-white focus:border-[#0057FF] outline-none transition-all"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3 top-3 pointer-events-none" />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="مسح البحث"
              className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center absolute left-2 top-2.5 cursor-pointer"
            >
              <X className="w-3 h-3" />
            </button>
          )}
        </div>

        {/* القوائم المنسدلة (شبكة 2×2 في الهاتف، صف مرن في التابلت والحاسوب) */}
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2 sm:gap-2.5 flex-1 lg:justify-end">
          <FilterSelect
            label="الحالة"
            options={[
              { label: 'كل الحالات', value: 'all' },
              { label: 'جديد', value: 'pending' },
              { label: 'قيد التجهيز', value: 'confirmed' },
              { label: 'جاهز للتسليم', value: 'shipped' },
              { label: 'مكتمل', value: 'delivered' },
              { label: 'ملغي', value: 'cancelled' },
            ]}
            value={filters.status}
            onChange={(val) => setFilters({ ...filters, status: val })}
          />

          <FilterSelect
            label="الاستلام"
            options={[
              { label: 'كل طرق الاستلام', value: 'all' },
              { label: 'توصيل', value: 'delivery' },
              { label: 'استلام من الفرع', value: 'pickup' },
            ]}
            value={filters.delivery}
            onChange={(val) => setFilters({ ...filters, delivery: val })}
          />

          <FilterSelect
            label="الدفع"
            options={[
              { label: 'كل طرق الدفع', value: 'all' },
              { label: 'حوالة بنكية', value: 'bank_transfer' },
              { label: 'عند الاستلام', value: 'cod' },
            ]}
            value={filters.paymentMethod}
            onChange={(val) => setFilters({ ...filters, paymentMethod: val })}
          />

          {/* زر الترتيب */}
          <button
            type="button"
            onClick={() =>
              setSortOrder(sortOrder === 'desc' ? 'asc' : 'desc')
            }
            className={`h-10 flex items-center justify-center gap-1.5 px-3 rounded-xl text-xs font-extrabold transition-colors border cursor-pointer ${
              sortOrder === 'asc'
                ? 'bg-[#0057FF] text-white border-[#0057FF]'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>{sortOrder === 'asc' ? 'الأقدم' : 'الأحدث'}</span>
          </button>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="col-span-2 sm:col-span-1 h-10 flex items-center justify-center gap-1 px-3 text-xs font-black text-red-600 bg-red-50 border border-red-100 rounded-xl hover:bg-red-100 transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
              <span>مسح الكل</span>
            </button>
          )}
        </div>
      </div>

      {/* 3. عرض الطلبات المتجاوب (بطاقات للجوال/التابلت + جدول للحاسوب) */}
      <OrdersTable
        orders={filteredOrders}
        totalOrdersCount={initialOrders.length}
        onResetFilters={hasActiveFilters ? clearFilters : undefined}
      />
    </div>
  );
};

interface FilterOption {
  label: string;
  value: string;
}

interface FilterSelectProps {
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (val: string) => void;
}

const FilterSelect = ({
  label,
  options,
  value,
  onChange,
}: FilterSelectProps) => (
  <div className="relative">
    <select
      aria-label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full h-10 appearance-none bg-slate-50 border border-slate-200 rounded-xl pl-8 pr-3 text-xs font-extrabold text-[#0F172A] outline-none focus:bg-white focus:border-[#0057FF] sm:min-w-[125px] cursor-pointer transition-colors"
    >
      {options.map((opt, i) => (
        <option key={i} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
    <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
  </div>
);