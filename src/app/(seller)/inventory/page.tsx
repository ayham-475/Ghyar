'use client';

import React, { useState } from 'react';
import { InventoryTabType } from '../../../features/inventory/types';
import {
  INVENTORY_ITEMS_MOCK,
  INVENTORY_STATS_MOCK,
  LOW_STOCK_ALERTS_MOCK,
} from '../../../features/inventory/data/inventory.mock';
import { InventorySubHeader } from '../../../features/inventory/components/InventorySubHeader';
import { InventoryStatsGrid } from '../../../features/inventory/components/InventoryStatCard';
import { InventoryFilterBar } from '../../../features/inventory/components/InventoryFilterBar';
import { InventoryTable } from '../../../features/inventory/components/InventoryTable';
import { LowStockBanner } from '../../../features/inventory/components/LowStockBanner';
import { LowStockAlertsList } from '../../../features/inventory/components/LowStockAlertCard';

import { MovementsTab } from '../../../features/inventory/components/MovementsTab'; // <-- استيراد تبويب الحركات

export default function SellerInventoryPage() {
  const [activeTab, setActiveTab] = useState<InventoryTabType>('all');

  return (
    <div className="space-y-5 max-w-[1400px] mx-auto pb-6" dir="rtl">
      
      {/* 1. الترويسة الرئيسية للصفحة */}
   

      {/* 2. شريط التبويبات الكبسولية وأزرار الإجراءات السريعة */}
      <InventorySubHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        alertsCount={LOW_STOCK_ALERTS_MOCK.length}
      />

      {/* 3. محتوى تبويب "جرد المخزون الكلي" */}
      {activeTab === 'all' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <InventoryStatsGrid stats={INVENTORY_STATS_MOCK} />
          <InventoryFilterBar />
          <InventoryTable
            items={INVENTORY_ITEMS_MOCK}
            totalCount={INVENTORY_STATS_MOCK.totalItems}
          />
        </div>
      )}

      {/* 4. محتوى تبويب "سجل حركات المخزون" (تم ربطه هنا) */}
      {activeTab === 'movements' && (
        <MovementsTab />
      )}

      {/* 5. محتوى تبويب "تنبيهات النواقص" */}
      {activeTab === 'alerts' && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <LowStockBanner count={LOW_STOCK_ALERTS_MOCK.length} />
          <LowStockAlertsList items={LOW_STOCK_ALERTS_MOCK} />
        </div>
      )}

    </div>
  );
}