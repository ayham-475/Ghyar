// src/features/inventory/components/InventoryTable.tsx
'use client';

import React, { useState } from 'react';
import {
  SquarePen,
  Flame,
  Hourglass,
  Printer,
  ArrowLeftRight,
  Percent,
  Lock,
  Disc,
} from 'lucide-react';
import { InventoryItem, StockStatus, UserRole } from '../types';

interface InventoryTableProps {
  items: InventoryItem[];
  totalCount: number;
  userRole: UserRole;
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

export const InventoryTable = ({ items, totalCount, userRole }: InventoryTableProps) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const isAllSelected = items.length > 0 && selectedIds.length === items.length;

  const toggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(items.map((item) => item.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col relative"
      dir="rtl"
    >
      {/* شريط الإجراءات المجمعة (Bulk Actions) يظهر عند تحديد أصناف */}
      {selectedIds.length > 0 && (
        <div className="bg-[#0F172A] text-white px-6 py-3 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#0057FF] text-white text-[12px] font-black flex items-center justify-center">
              {selectedIds.length}
            </span>
            <span className="text-[13px] font-black">أصناف محددة للإجراء الجماعي:</span>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => alert(`نقل ${selectedIds.length} أصناف بين المستودعات`)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[12px] font-bold transition-colors cursor-pointer"
            >
              <ArrowLeftRight className="w-3.5 h-3.5 text-blue-400" />
              نقل لمستودع آخر
            </button>
            <button
              type="button"
              onClick={() => alert(`طباعة ملصقات الباركود لـ ${selectedIds.length} أصناف`)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-[12px] font-bold transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-emerald-400" />
              طباعة ملصقات الباركود
            </button>
            {userRole === 'owner' && (
              <button
                type="button"
                onClick={() => alert(`تفعيل عرض خصم لتسييل المخزون المحدد`)}
                className="flex items-center gap-1.5 px-3.5 py-1.5 bg-amber-500/20 border border-amber-400/40 hover:bg-amber-500/30 text-amber-300 rounded-lg text-[12px] font-black transition-colors cursor-pointer"
              >
                <Percent className="w-3.5 h-3.5" />
                تخفيض لتسييل الراكد
              </button>
            )}
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-[11.5px] font-bold text-slate-400 hover:text-white mr-2 cursor-pointer"
            >
              إلغاء التحديد
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto overflow-y-auto max-h-[480px] no-scrollbar">
        <table className="w-full text-right border-collapse min-w-[1150px]">
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200">
            <tr>
              <th className="py-3.5 px-4 w-10 text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={toggleSelectAll}
                  className="w-4 h-4 rounded border-slate-300 text-[#0057FF] focus:ring-[#0057FF] cursor-pointer"
                />
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600">
                الصنف والترميز والدوران
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                المستودع والرف
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الكمية (متاح / محجوز)
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الحد الأدنى
              </th>
              {/* إخفاء عمود التكلفة السري عن أمين المستودع */}
              {userRole === 'owner' && (
                <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center bg-amber-50/40">
                  التكلفة والهامش (سري)
                </th>
              )}
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                سعر البيع (ريال)
              </th>
              <th className="py-3.5 px-4 text-[12px] font-extrabold text-slate-600 text-center">
                الحالة المنطقية
              </th>
              <th className="py-3.5 px-5 text-[12px] font-extrabold text-slate-600 text-center">
                إجراءات
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {items.map((item, idx) => {
              const style = STATUS_BADGE_STYLES[item.status];
              const isSelected = selectedIds.includes(item.id);
              const profitMargin =
                item.unitPrice > 0
                  ? Math.round(((item.unitPrice - item.costPrice) / item.unitPrice) * 100)
                  : 0;

              return (
                <tr
                  key={`${item.id}-${idx}`}
                  className={`transition-colors ${
                    isSelected ? 'bg-blue-50/40' : 'hover:bg-slate-50/70 bg-white'
                  }`}
                >
                  {/* 1. خانة التحديد */}
                  <td className="py-3.5 px-4 align-middle text-center">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectRow(item.id)}
                      className="w-4 h-4 rounded border-slate-300 text-[#0057FF] focus:ring-[#0057FF] cursor-pointer"
                    />
                  </td>

                  {/* 2. الصورة المصغرة (40x40) + الاسم + سرعة الدوران */}
                  <td className="py-3.5 px-4 align-middle">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                        <Disc className="w-5 h-5 text-slate-600" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <p className="text-[13.5px] font-black text-[#0F172A]">{item.name}</p>
                          {item.velocity === 'fast' && (
                            <span
                              title="صنف سريع الدوران والطلب"
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-orange-50 text-orange-600 text-[10px] font-black border border-orange-200"
                            >
                              <Flame className="w-3 h-3 fill-orange-500" /> سريع
                            </span>
                          )}
                          {item.velocity === 'slow' && (
                            <span
                              title="صنف راكد - ينصح بعمل خصم لتسييله"
                              className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[10px] font-black border border-slate-200"
                            >
                              <Hourglass className="w-3 h-3" /> راكد
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] font-bold text-slate-400 mt-0.5" dir="ltr">
                          SKU: {item.sku} <span className="mx-1">•</span> OEM: {item.oemNumber}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* 3. المستودع والرف */}
                  <td className="py-3.5 px-4 align-middle text-center">
                    <p className="text-[12px] font-bold text-slate-700">{item.warehouse}</p>
                    <span
                      className="inline-block mt-1 px-2 py-0.5 bg-slate-100 border border-slate-200 rounded text-[11px] font-black text-[#0F172A]"
                      dir="ltr"
                    >
                      {item.location}
                    </span>
                  </td>

                  {/* 4. الكمية الفعالة مقابل المحجوزة (جدار الحماية) */}
                  <td className="py-3.5 px-4 align-middle text-center">
                    <div className="flex flex-col items-center gap-1">
                      <span
                        className={`inline-flex items-center justify-center min-w-[54px] py-0.5 px-3 rounded-lg text-[13px] font-black text-white ${style.qtyBg}`}
                      >
                        {item.availableQty} متاح
                      </span>
                      {item.reservedQty > 0 ? (
                        <span className="inline-flex items-center gap-1 text-[10.5px] font-black text-purple-700 bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-md">
                          <Lock className="w-2.5 h-2.5" /> {item.reservedQty} محجوز لطلب
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold text-slate-400">0 محجوز</span>
                      )}
                    </div>
                  </td>

                  {/* 5. الحد الأدنى */}
                  <td className="py-3.5 px-4 align-middle text-center text-[13px] font-black text-slate-600">
                    {item.minQty}
                  </td>

                  {/* 6. التكلفة والربح (يظهر للمالك فقط) */}
                  {userRole === 'owner' && (
                    <td className="py-3.5 px-4 align-middle text-center bg-amber-50/20">
                      <p className="text-[12.5px] font-black text-slate-600">
                        {item.costPrice.toLocaleString()} ريال
                      </p>
                      <span className="text-[10.5px] font-black text-emerald-600">
                        ربح +{profitMargin}%
                      </span>
                    </td>
                  )}

                  {/* 7. سعر البيع بالريال اليمني */}
                  <td className="py-3.5 px-4 align-middle text-center">
                    <span className="text-[13.5px] font-black text-[#0F172A]">
                      {item.unitPrice.toLocaleString()} ريال
                    </span>
                  </td>

                  {/* 8. الحالة المنطقية */}
                  <td className="py-3.5 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center justify-center min-w-[84px] px-3 py-1 rounded-lg text-[11.5px] font-black ${style.badgeBg} ${style.badgeText}`}
                    >
                      {item.status}
                    </span>
                  </td>

                  {/* 9. الإجراءات (طباعة باركود + تعديل مقيد بالصلاحية) */}
                  <td className="py-3.5 px-5 align-middle text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          alert(`طباعة ملصق باركود حراري للصنف: ${item.sku} | الرف: ${item.location}`)
                        }
                        title="طباعة ملصق الباركود والرف"
                        className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-blue-50 hover:text-[#0057FF] hover:border-blue-200 transition-colors cursor-pointer"
                      >
                        <Printer className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          userRole === 'owner'
                            ? alert(`تعديل بيانات وسعر الصنف: ${item.name}`)
                            : alert('صلاحية أمين المستودع تسمح بتعديل موقع الرف فقط (تعديل السعر مقفل)')
                        }
                        title={userRole === 'owner' ? 'تعديل الصنف والأسعار' : 'تعديل موقع الرف فقط'}
                        className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <SquarePen className="w-4 h-4" />
                      </button>
                    </div>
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
          عرض {items.length} من أصل {totalCount.toLocaleString()} صنف مسجل في المستودعات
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