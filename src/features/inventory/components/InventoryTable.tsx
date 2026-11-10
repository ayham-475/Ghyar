'use client';

import React from 'react';
import { SquarePen } from 'lucide-react';
import { InventoryItem, StockStatus } from '../types';

interface InventoryTableProps {
  items: InventoryItem[];
  totalCount: number;
}

const STATUS_BADGE_STYLES: Record<
  StockStatus,
  { badgeBg: string; badgeText: string; qtyBg: string }
> = {
  'متوفر (جيد)': {
    badgeBg: 'bg-[#D1FAE5]',
    badgeText: 'text-[#059669]',
    qtyBg: 'bg-[#10B981]',
  },
  'منخفض': {
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#D97706]',
    qtyBg: 'bg-[#F59E0B]',
  },
  'نافد تماماً': {
    badgeBg: 'bg-[#FEE2E2]',
    badgeText: 'text-[#DC2626]',
    qtyBg: 'bg-[#EF4444]',
  },
};

export const InventoryTable = ({ items, totalCount }: InventoryTableProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col"
      dir="rtl"
    >
<div className="overflow-x-auto overflow-y-auto max-h-[480px] no-scrollbar">
  <table className="w-full text-right border-collapse min-w-[1000px]">
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200">
            <tr>
              <th className="py-3.5 px-5 text-[12px] font-extrabold text-slate-600">
                اسم الصنف والرمز
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                المستودع
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الكمية المتوفرة
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الحد الأدنى
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                سعر الوحدة
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الحالة المنطقية
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                موقع التخزين (الرف)
              </th>
              <th className="py-3.5 px-5 text-[12px] font-extrabold text-slate-600 text-center">
                إجراء
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {items.map((item, idx) => {
              const style = STATUS_BADGE_STYLES[item.status];
              return (
                <tr
                  key={`${item.id}-${idx}`}
                  className="hover:bg-slate-50/70 transition-colors bg-white"
                >
                  <td className="py-3.5 px-5 align-middle">
                    <p className="text-[13.5px] font-black text-[#0F172A]">{item.name}</p>
                    <p className="text-[11px] font-bold text-slate-400 mt-0.5" dir="ltr">
                      SKU: {item.sku}
                    </p>
                  </td>

                  <td className="py-3.5 px-4 align-middle text-center text-[12.5px] font-bold text-slate-600">
                    {item.warehouse}
                  </td>

                  <td className="py-3.5 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center justify-center min-w-[52px] py-1 px-3 rounded-lg text-[13px] font-black text-white ${style.qtyBg}`}
                    >
                      {item.availableQty}
                    </span>
                  </td>

                  <td className="py-3.5 px-4 align-middle text-center text-[13px] font-black text-slate-600">
                    {item.minQty}
                  </td>

                  <td
                    className="py-3.5 px-4 align-middle text-center text-[13px] font-black text-[#0F172A]"
                    dir="ltr"
                  >
                    ${item.unitPrice.toFixed(2)}
                  </td>

                  <td className="py-3.5 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center justify-center min-w-[84px] px-3 py-1 rounded-lg text-[11.5px] font-black ${style.badgeBg} ${style.badgeText}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  <td
                    className="py-3.5 px-4 align-middle text-center text-[12.5px] font-black text-slate-700"
                    dir="ltr"
                  >
                    {item.location}
                  </td>

                  <td className="py-3.5 px-5 align-middle text-center">
                    <button
                      type="button"
                      className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 mx-auto cursor-pointer"
                    >
                      <SquarePen className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* شريط الترقيم السفلي */}
      <div className="border-t border-slate-100 px-6 py-3.5 flex items-center justify-between bg-white">
        <p className="text-[12px] font-bold text-slate-500">
          عرض 1 إلى {items.length} من أصل {totalCount.toLocaleString()} صنف
        </p>
        <div className="flex items-center gap-1.5">
          {[1, 2, 3].map((page) => (
            <button
              key={page}
              type="button"
              className={`w-8 h-8 rounded-lg flex items-center justify-center text-[12px] font-black border transition-all cursor-pointer ${
                page === 1
                  ? 'bg-[#0057FF] text-white border-[#0057FF]'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};