'use client';

import React from 'react';
import { Plus } from 'lucide-react';
import { InventoryTabType } from '../types';
import Link from 'next/link';
interface InventorySubHeaderProps {
  activeTab: InventoryTabType;
  onTabChange: (tab: InventoryTabType) => void;
  alertsCount: number;
}

export const InventorySubHeader = ({
  activeTab,
  onTabChange,
  alertsCount,
}: InventorySubHeaderProps) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-4" dir="rtl">
      
      {/* التبويبات الكبسولية (يمين) */}
      <div className="bg-[#EAEFF5] p-1.5 rounded-xl flex items-center gap-1 border border-slate-200/60">
        <button
          type="button"
          onClick={() => onTabChange('all')}
          className={`px-4 py-2 rounded-lg text-[13px] font-black transition-all cursor-pointer ${
            activeTab === 'all'
              ? 'bg-white text-[#0057FF] shadow-xs'
              : 'text-slate-600 hover:text-[#0F172A]'
          }`}
        >
          جرد المخزون الكلي
        </button>

        <button
          type="button"
          onClick={() => onTabChange('movements')}
          className={`px-4 py-2 rounded-lg text-[13px] font-black transition-all cursor-pointer ${
            activeTab === 'movements'
              ? 'bg-white text-[#0057FF] shadow-xs'
              : 'text-slate-600 hover:text-[#0F172A]'
          }`}
        >
          سجل حركات المخزون
        </button>

        <button
          type="button"
          onClick={() => onTabChange('alerts')}
          className={`px-4 py-2 rounded-lg text-[13px] font-black transition-all flex items-center gap-2 cursor-pointer ${
            activeTab === 'alerts'
              ? 'bg-white text-red-600 shadow-xs'
              : 'text-slate-600 hover:text-[#0F172A]'
          }`}
        >
          <span>تنبيهات النواقص</span>
          <span className="w-5 h-5 rounded-full bg-red-500 text-white text-[11px] font-black flex items-center justify-center">
            {alertsCount}
          </span>
        </button>
      </div>

      {/* أزرار الإجراءات السريعة (يسار) */}
      <div className="flex items-center gap-3">
        
        {/* أزرار تبويب: جرد المخزون الكلي */}
        {activeTab === 'all' && (
          <>
            <button
              type="button"
              className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
            >
              جرد وتسوية سريعة
            </button>
            <Link href="/inventory/add_products">
            <button
              type="button"
              className="flex items-center gap-2 px-5 py-2.5 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>إضافة صنف جديد</span>
            </button>
            </Link>
          </>
        )}

        {/* أزرار تبويب: سجل حركات المخزون */}
        {activeTab === 'movements' && (
          <>
            <button
              type="button"
              className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-slate-700 hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
            >
              <span>- تسجيل حركة صرف</span>
            </button>
            <button
              type="button"
              className="px-5 py-2.5 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
            >
              <span>+ تسجيل حركة إضافة</span>
            </button>
          </>
        )}

        {/* أزرار تبويب: تنبيهات النواقص */}
        {activeTab === 'alerts' && (
          <button
            type="button"
            className="px-5 py-2.5 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
          >
            تغذية جميع النواقص دفعة واحدة
          </button>
        )}
      </div>

    </div>
  );
};