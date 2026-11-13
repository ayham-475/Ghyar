// src/features/inventory/components/InventoryStatsGrid.tsx
import React from 'react';
import { InventorySummaryStats } from '../types';

interface StatCardItemProps {
  title: string;
  value: string;
  unit: string;
  indicatorColor: string;
  valueColor: string;
  titleColor?: string;
  borderColor?: string;
}

export const InventoryStatCard = ({
  title,
  value,
  unit,
  indicatorColor,
  valueColor,
  titleColor = 'text-slate-600',
  borderColor = 'border-slate-200/90',
}: StatCardItemProps) => {
  return (
    <div
      className={`bg-white rounded-2xl border ${borderColor} p-4 flex items-center justify-between shadow-2xs`}
    >
      <div className="flex-1 text-right pl-3">
        <p className={`text-[12px] font-extrabold ${titleColor} mb-1.5`}>{title}</p>
        <div className="flex items-baseline gap-1.5">
          <span className={`text-[24px] font-black leading-none ${valueColor}`}>
            {value}
          </span>
          <span className={`text-[12px] font-bold ${valueColor} opacity-80`}>
            {unit}
          </span>
        </div>
      </div>
      <div className={`w-1.5 h-12 rounded-full ${indicatorColor} shrink-0`} />
    </div>
  );
};

export const InventoryStatsGrid = ({ stats }: { stats: InventorySummaryStats }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" dir="rtl">
      <InventoryStatCard
        title="إجمالي الأصناف المسجلة"
        value={stats.totalItems.toLocaleString()}
        unit="صنف"
        indicatorColor="bg-[#0057FF]"
        valueColor="text-[#0F172A]"
      />
      <InventoryStatCard
        title="أصناف بحالة ممتازة (متوفر)"
        value={stats.optimalItems.toLocaleString()}
        unit="صنف"
        indicatorColor="bg-[#10B981]"
        valueColor="text-[#10B981]"
      />
      <InventoryStatCard
        title="أصناف قاربت على النفاد (منخفض)"
        value={stats.lowStockItems.toLocaleString()}
        unit="صنف"
        indicatorColor="bg-[#F59E0B]"
        valueColor="text-[#D97706]"
        titleColor="text-[#D97706]"
        borderColor="border-amber-200"
      />
      <InventoryStatCard
        title="أصناف نافدة تماماً (رصيد صفر)"
        value={stats.outOfStockItems.toLocaleString()}
        unit="صنف"
        indicatorColor="bg-[#EF4444]"
        valueColor="text-[#DC2626]"
        titleColor="text-[#DC2626]"
        borderColor="border-red-200"
      />
    </div>
  );
};