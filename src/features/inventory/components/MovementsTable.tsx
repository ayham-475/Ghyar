// src/features/inventory/components/MovementsTable.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, UserCheck, FileText, AlertTriangle } from 'lucide-react';
import { InventoryMovement } from '../types';

interface MovementsTableProps {
  movements: InventoryMovement[];
}

export const MovementsTable = ({ movements }: MovementsTableProps) => {
  return (
    <div
      className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden flex flex-col animate-in fade-in duration-300"
      dir="rtl"
    >
      <div className="overflow-x-auto overflow-y-auto max-h-[500px] no-scrollbar">
        <table className="w-full text-right border-collapse min-w-[1050px]">
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200">
            <tr>
              <th className="py-4 px-5 text-[12px] font-extrabold text-slate-500 text-center">
                المستودع
              </th>
              <th className="py-4 px-4 text-[12px] font-extrabold text-slate-500 text-center">
                نوع العملية
              </th>
              <th className="py-4 px-5 text-[12px] font-extrabold text-slate-500 text-right">
                الصنف والرمز
              </th>
              <th className="py-4 px-4 text-[12px] font-extrabold text-slate-500 text-center">
                الكمية المتحركة
              </th>
              <th className="py-4 px-4 text-[12px] font-extrabold text-slate-500 text-center">
                الرصيد بعد الحركة
              </th>
              <th className="py-4 px-4 text-[12px] font-extrabold text-slate-500 text-right">
                بواسطة الموظف (المساءلة)
              </th>
              <th className="py-4 px-4 text-[12px] font-extrabold text-slate-500 text-center">
                المرجع / السبب والملاحظات
              </th>
              <th className="py-4 px-5 text-[12px] font-extrabold text-slate-500 text-center">
                التاريخ والوقت
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {movements.map((mov, idx) => {
              const isAdd = mov.qtyChange > 0;
              const isAdjustment = mov.type === 'تسوية جرد';

              return (
                <tr
                  key={`${mov.id}-${idx}`}
                  className="hover:bg-slate-50/70 transition-colors bg-white"
                >
                  {/* 1. المستودع */}
                  <td className="py-4 px-5 align-middle text-center">
                    <span className="inline-block px-3.5 py-1 bg-[#D1FAE5] text-[#059669] rounded-lg text-[12px] font-black">
                      {mov.warehouse}
                    </span>
                  </td>

                  {/* 2. نوع العملية */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[12px] font-black ${
                        isAdjustment
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : isAdd
                          ? 'bg-blue-50 text-[#0057FF]'
                          : 'bg-red-50 text-red-600'
                      }`}
                    >
                      {isAdjustment && <AlertTriangle className="w-3.5 h-3.5" />}
                      {mov.type}
                    </span>
                  </td>

                  {/* 3. الصنف */}
                  <td className="py-4 px-5 align-middle text-right">
                    <p className="text-[13.5px] font-black text-[#0F172A]">{mov.itemName}</p>
                    <p className="text-[11px] font-bold text-slate-400 mt-0.5" dir="ltr">
                      SKU: {mov.itemSku}
                    </p>
                  </td>

                  {/* 4. الكمية المتحركة */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      className={`text-[15px] font-black ${
                        isAdd ? 'text-[#059669]' : 'text-red-600'
                      }`}
                      dir="ltr"
                    >
                      {isAdd ? '+' : ''}
                      {mov.qtyChange}
                    </span>
                  </td>

                  {/* 5. الرصيد بعد الحركة */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span className="inline-block px-3 py-1 bg-slate-100 rounded-lg text-[14px] font-black text-[#0F172A]">
                      {mov.balanceAfter}
                    </span>
                  </td>

                  {/* 6. الموظف المنفذ (staff_user_id) */}
                  <td className="py-4 px-4 align-middle text-right">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0">
                        <UserCheck className="w-3.5 h-3.5 text-slate-600" />
                      </div>
                      <div>
                        <p className="text-[12.5px] font-black text-[#0F172A]">{mov.staffName}</p>
                        <p className="text-[10.5px] font-bold text-slate-400">{mov.staffRole}</p>
                      </div>
                    </div>
                  </td>

                  {/* 7. المرجع القابل للنقر (reference_id) والملاحظات */}
                  <td className="py-4 px-4 align-middle text-center">
                    {mov.referenceType === 'order' ? (
                      <Link
                        href={`/orders/${mov.referenceId}`}
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-50 hover:bg-blue-100 text-[#0057FF] border border-blue-200 rounded-lg text-[12px] font-black transition-colors"
                      >
                        <span>{mov.reference}</span>
                        <ExternalLink className="w-3 h-3" />
                      </Link>
                    ) : mov.referenceType === 'po' ? (
                      <button
                        type="button"
                        onClick={() => alert(`عرض مستند أمر الشراء: ${mov.reference}`)}
                        className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg text-[12px] font-black transition-colors cursor-pointer"
                      >
                        <FileText className="w-3 h-3" />
                        <span dir="ltr">{mov.reference}</span>
                      </button>
                    ) : (
                      <div className="flex flex-col items-center">
                        <span className="text-[12px] font-black text-amber-700">
                          {mov.reference}
                        </span>
                        {mov.notes && (
                          <span className="text-[10.5px] font-bold text-slate-500 mt-0.5 max-w-[180px] truncate" title={mov.notes}>
                            السبب: {mov.notes}
                          </span>
                        )}
                      </div>
                    )}
                  </td>

                  {/* 8. التاريخ والوقت */}
                  <td className="py-4 px-5 align-middle text-center whitespace-nowrap" dir="ltr">
                    <p className="text-[12.5px] font-black text-[#0F172A]">{mov.date}</p>
                    <p className="text-[11px] font-bold text-slate-400 mt-0.5">{mov.time}</p>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};