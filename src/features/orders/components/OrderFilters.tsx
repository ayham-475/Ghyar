'use client';

import React, { useState, useMemo } from 'react';
import { ChevronDown, Filter, X } from 'lucide-react';
import { OrdersTable } from './OrdersTable';
import { Order } from '../types';


export const OrdersDashboard = ({ initialOrders }: { initialOrders: Order[] }) => {
  // 1. حالة الفلاتر المحلية (يتم حفظ القيمة الفعلية للـ API هنا)
  const [filters, setFilters] = useState({
    status: 'all',
    date: 'all',
    delivery: 'all',
    paymentMethod: 'all', // طريقة الدفع
  });
  const [sortOrder, setSortOrder] = useState<'desc' | 'asc'>('desc');

  // 2. محرك الفلترة الذكي
  const filteredOrders = useMemo(() => {
    let result = [...initialOrders];

    // فلترة حالة الطلب
    if (filters.status !== 'all') {
      result = result.filter((o) => o.order_status === filters.status);
    }

    
    // فلترة الاستلام
    if (filters.delivery !== 'all') {
      result = result.filter((o) => o.fulfillment_type === filters.delivery);
    }

    // فلترة الدفع
    if (filters.paymentMethod !== 'all') {
      result = result.filter((o) => o.payment_method === filters.paymentMethod);
    }

    // الترتيب (حسب المعرف id كمؤشر زمني)
    result.sort((a, b) => {
      if (sortOrder === 'desc') return a.id < b.id ? 1 : -1;
      return a.id > b.id ? 1 : -1;
    });

    return result;
  }, [initialOrders, filters, sortOrder]);

  const hasActiveFilters = Object.values(filters).some(val => val !== 'all');

  const clearFilters = () => {
    setFilters({ status: 'all', date: 'all', delivery: 'all', paymentMethod: 'all' });
  };

  return (
    <div className="space-y-6">
      {/* 3. شريط الفلاتر */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-4 flex-1">
          
          <FilterSelect
            label="حالة الطلب:"
            options={[
              { label: 'الكل', value: 'all' },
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
            label="الاستلام:"
            options={[
              { label: 'الكل', value: 'all' },
              { label: 'توصيل', value: 'delivery' },
              { label: 'استلام من الفرع', value: 'pickup' },
            ]}
            value={filters.delivery}
            onChange={(val) => setFilters({ ...filters, delivery: val })}
          />

          <FilterSelect
            label="الدفع:"
            options={[
              { label: 'الكل', value: 'all' },
              { label: 'حوالة بنكية', value: 'bank_transfer' },
              { label: 'عند الاستلام', value: 'cod' },
            ]}
            value={filters.paymentMethod}
            onChange={(val) => setFilters({ ...filters, paymentMethod: val })}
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

// المكون المساعد الخاص بالقوائم المنسدلة (تم تحديثه ليدعم كائنات تحتوي على label و value)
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
          <option key={i} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
    </div>
  </div>
);