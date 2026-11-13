// src/app/(seller)/inventory/page.tsx
'use client';

import React, { useState, useMemo } from 'react';
import { Printer, X, FileCheck2 } from 'lucide-react';
import {
  InventoryItem,
  InventorySummaryStats,
  InventoryTabType,
  UserRole,
} from '../../../features/inventory/types';
import { InventorySubHeader } from '../../../features/inventory/components/InventorySubHeader';
import { InventoryStatsGrid } from '../../../features/inventory/components/InventoryStatCard';
import { InventoryFilterBar } from '../../../features/inventory/components/InventoryFilterBar';
import { InventoryTable } from '../../../features/inventory/components/InventoryTable';
import { MovementsTab } from '../../../features/inventory/components/MovementsTab';

import { LowStockAlertsList } from '../../../features/inventory/components/LowStockAlertCard';
const INITIAL_INVENTORY_ITEMS: InventoryItem[] = [
  {
    id: 'INV-1',
    masterPartId: 'CAT-BRK-01',
    name: 'بلاطات فرامل أمامي',
    sku: 'BRK-04465-TY',
    oemNumber: '04465-02220',
    category: 'فرامل',
    warehouse: 'المستودع الرئيسي',
    zone: 'الممر B',
    location: 'B-ING-70',
    availableQty: 120,
    reservedQty: 5,
    minQty: 15,
    costPrice: 15000,
    unitPrice: 20700,
    status: 'متوفر (جيد)',
    velocity: 'fast',
  },
  {
    id: 'INV-2',
    masterPartId: 'CAT-FLT-01',
    name: 'فلتر زيت محرك أصلي',
    sku: 'FLT-90915-YZ',
    oemNumber: '90915-YZZD2',
    category: 'فلاتر',
    warehouse: 'المستودع الرئيسي',
    zone: 'الممر B',
    location: 'B-ING-30',
    availableQty: 0,
    reservedQty: 2,
    minQty: 15,
    costPrice: 3500,
    unitPrice: 5000,
    status: 'نافد تماماً',
    velocity: 'fast',
  },
  {
    id: 'INV-3',
    masterPartId: 'CAT-FLT-02',
    name: 'فلتر هواء محرك',
    sku: 'AIR-17801-OV',
    oemNumber: '17801-0V020',
    category: 'فلاتر',
    warehouse: 'المستودع الرئيسي',
    zone: 'الممر B',
    location: 'B-ING-70',
    availableQty: 5,
    reservedQty: 0,
    minQty: 15,
    costPrice: 6000,
    unitPrice: 8500,
    status: 'منخفض',
    velocity: 'normal',
  },
  {
    id: 'INV-4',
    masterPartId: 'CAT-SPK-01',
    name: 'بواجي إشعال ليزر',
    sku: 'SPK-90919-01',
    oemNumber: '90919-01253',
    category: 'كهرباء',
    warehouse: 'المستودع الرئيسي',
    zone: 'الممر B',
    location: 'B-ING-10',
    availableQty: 0,
    reservedQty: 0,
    minQty: 15,
    costPrice: 12000,
    unitPrice: 16500,
    status: 'نافد تماماً',
    velocity: 'fast',
  },
  {
    id: 'INV-5',
    masterPartId: 'CAT-BLT-01',
    name: 'سير محرك خارجي',
    sku: 'BLT-90916-02',
    oemNumber: '90916-02705',
    category: 'سيور وتبريد',
    warehouse: 'مستودع الفرع',
    zone: 'الممر B',
    location: 'B-ING-100',
    availableQty: 8,
    reservedQty: 1,
    minQty: 15,
    costPrice: 9500,
    unitPrice: 13000,
    status: 'منخفض',
    velocity: 'slow',
  },
  {
    id: 'INV-6',
    masterPartId: 'CAT-WMP-01',
    name: 'مضخة مياه محرك',
    sku: 'WMP-16100-39',
    oemNumber: '16100-39466',
    category: 'سيور وتبريد',
    warehouse: 'المستودع الرئيسي',
    zone: 'الممر B',
    location: 'B-ING-90',
    availableQty: 25,
    reservedQty: 3,
    minQty: 15,
    costPrice: 22000,
    unitPrice: 29000,
    status: 'متوفر (جيد)',
    velocity: 'normal',
  },
];

export default function SellerInventoryPage() {
  const [activeTab, setActiveTab] = useState<InventoryTabType>('all');
  const [userRole, setUserRole] = useState<UserRole>('owner');
  const [items, setItems] = useState<InventoryItem[]>(INITIAL_INVENTORY_ITEMS);
  const [showPOModal, setShowPOModal] = useState(false);

  // حالات الفلترة اللحظية في المتصفح (Client-side Filtering)
  const [searchQuery, setSearchQuery] = useState('');
  const [warehouseFilter, setWarehouseFilter] = useState('الكل');
  const [categoryFilter, setCategoryFilter] = useState('الكل');
  const [statusFilter, setStatusFilter] = useState('الكل');

  const stats: InventorySummaryStats = {
    totalItems: 1240,
    optimalItems: 1185,
    lowStockItems: 38,
    outOfStockItems: 17,
  };

  // تصفية عناصر المخزون الكلي فورياً
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        q === '' ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.oemNumber.toLowerCase().includes(q) ||
        item.location.toLowerCase().includes(q);

      const matchesWarehouse =
        warehouseFilter === 'الكل' || item.warehouse === warehouseFilter;
      const matchesCategory =
        categoryFilter === 'الكل' || item.category === categoryFilter;
      const matchesStatus =
        statusFilter === 'الكل' || item.status === statusFilter;

      return matchesSearch && matchesWarehouse && matchesCategory && matchesStatus;
    });
  }, [items, searchQuery, warehouseFilter, categoryFilter, statusFilter]);

  // قائمة الأصناف الناقصة أو النافدة
  const lowStockItems = useMemo(() => {
    return items.filter((item) => item.availableQty <= item.minQty);
  }, [items]);

  // دالة التغذية الفورية من شاشة النواقص
  const handleQuickRestock = (id: string, addedQty: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const newQty = item.availableQty + addedQty;
        const newStatus =
          newQty === 0
            ? 'نافد تماماً'
            : newQty <= item.minQty
            ? 'منخفض'
            : 'متوفر (جيد)';
        return {
          ...item,
          availableQty: newQty,
          status: newStatus,
        };
      })
    );
  };

  const resetFilters = () => {
    setSearchQuery('');
    setWarehouseFilter('الكل');
    setCategoryFilter('الكل');
    setStatusFilter('الكل');
  };

  return (
    <div className="space-y-5 pb-8" dir="rtl">
      {/* 1. الشريط العلوي للتبويبات والصلاحيات والأزرار السريعة */}
      <InventorySubHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        alertsCount={lowStockItems.length}
        userRole={userRole}
        onRoleChange={setUserRole}
        onExportPO={() => setShowPOModal(true)}
        onQuickAdjustment={() => setActiveTab('movements')}
      />

      {/* 2. محتوى التبويب الأول: جرد المخزون الكلي */}
      {activeTab === 'all' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <InventoryStatsGrid stats={stats} />
          <InventoryFilterBar
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            warehouseFilter={warehouseFilter}
            onWarehouseChange={setWarehouseFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            onReset={resetFilters}
          />
          <InventoryTable
            items={filteredItems}
            totalCount={stats.totalItems}
            userRole={userRole}
          />
        </div>
      )}

      {/* 3. محتوى التبويب الثاني: سجل حركات المخزون (الصندوق الأسود) */}
      {activeTab === 'movements' && <MovementsTab />}

      {/* 4. محتوى التبويب الثالث: تنبيهات النواقص وأوامر الشراء */}
      {activeTab === 'alerts' && (
        <LowStockAlertsList items={lowStockItems} onRestock={handleQuickRestock} />
      )}

      {/* نافذة معاينة وتصدير أمر الشراء الآلي للموردين (Automated Purchase Order PDF) */}
      {showPOModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 shadow-2xl animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-4">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-6 h-6 text-[#0057FF]" />
                <div>
                  <h3 className="text-[16px] font-black text-[#0F172A]">
                    أمر شراء قياسي للموردين (Purchase Order #PO-2026-89)
                  </h3>
                  <p className="text-[11.5px] font-bold text-slate-500">
                    تم تجميع كافة الأصناف التي وصلت للحد الأدنى تلقائياً لإرسالها للوكيل أو المورد
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowPOModal(false)}
                className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="border border-slate-200 rounded-xl overflow-hidden mb-5">
              <table className="w-full text-right text-[12px]">
                <thead className="bg-slate-50 border-b border-slate-200 font-extrabold text-slate-600">
                  <tr>
                    <th className="py-2.5 px-4">الصنف</th>
                    <th className="py-2.5 px-3 text-center">رقم الوكالة (OEM)</th>
                    <th className="py-2.5 px-3 text-center">الرصيد الحالي</th>
                    <th className="py-2.5 px-4 text-center">الكمية المطلوبة للتوريد</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-bold">
                  {lowStockItems.map((item) => {
                    const orderQty = Math.max(item.minQty * 2 - item.availableQty, item.minQty);
                    return (
                      <tr key={item.id}>
                        <td className="py-2.5 px-4 font-black text-[#0F172A]">{item.name}</td>
                        <td className="py-2.5 px-3 text-center text-slate-600" dir="ltr">
                          {item.oemNumber}
                        </td>
                        <td className="py-2.5 px-3 text-center text-red-600">
                          {item.availableQty}
                        </td>
                        <td className="py-2.5 px-4 text-center font-black text-[#0057FF]">
                          {orderQty} قطعة
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowPOModal(false)}
                className="px-5 py-2.5 rounded-xl border border-slate-200 text-[13px] font-black text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                إغلاق
              </button>
              <button
                type="button"
                onClick={() => {
                  window.print();
                  setShowPOModal(false);
                }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-[#0057FF] hover:bg-blue-700 text-white text-[13px] font-black shadow-sm cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                طباعة / حفظ كملف PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}