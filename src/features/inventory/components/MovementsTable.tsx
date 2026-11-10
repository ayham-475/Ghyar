'use client';

import React from 'react';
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
      {/* هنا تم تعديل الكلاس إلى no-scrollbar للحصول على التمرير المخفي الاحترافي */}
      <div className="overflow-x-auto overflow-y-auto max-h-[500px] no-scrollbar">
        <table className="w-full text-right border-collapse min-w-[950px]">
          {/* الترويسة */}
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200">
            <tr>
              <th className="py-4 px-6 text-[12.5px] font-extrabold text-slate-500 text-center">المستودع</th>
              <th className="py-4 px-4 text-[12.5px] font-extrabold text-slate-500 text-center">نوع العملية</th>
              <th className="py-4 px-6 text-[12.5px] font-extrabold text-slate-500 text-right">الصنف</th>
              <th className="py-4 px-4 text-[12.5px] font-extrabold text-slate-500 text-center">الكمية المتحركة</th>
              <th className="py-4 px-4 text-[12.5px] font-extrabold text-slate-500 text-center">الرصيد بعد الحركة</th>
              <th className="py-4 px-4 text-[12.5px] font-extrabold text-slate-500 text-center">المرجع / السبب</th>
              <th className="py-4 px-6 text-[12.5px] font-extrabold text-slate-500 text-center">التاريخ والوقت</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {movements.map((mov, idx) => {
              const isAdd = mov.qtyChange > 0;
              
              return (
                <tr
                  key={`${mov.id}-${idx}`}
                  className="hover:bg-slate-50/70 transition-colors bg-white"
                >
                  {/* المستودع (كبسولة خضراء كما في الصورة) */}
                  <td className="py-4 px-6 align-middle text-center">
                    <span className="inline-block px-4 py-1.5 bg-[#D1FAE5] text-[#059669] rounded-lg text-[12px] font-black">
                      {mov.warehouse}
                    </span>
                  </td>

                  {/* نوع العملية */}
                  <td className="py-4 px-4 align-middle text-center">
                     <span className={`text-[12.5px] font-black ${isAdd ? 'text-[#0057FF]' : 'text-red-600'}`}>
                        {mov.type}
                     </span>
                  </td>

                  {/* الصنف */}
                  <td className="py-4 px-6 align-middle text-right">
                    <p className="text-[13.5px] font-black text-[#0F172A]">{mov.itemName}</p>
                    <p className="text-[11px] font-bold text-slate-400 mt-0.5" dir="ltr">
                      SKU: {mov.itemSku}
                    </p>
                  </td>

                  {/* الكمية المتحركة (ملونة) */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span className={`text-[15px] font-black ${isAdd ? 'text-[#059669]' : 'text-red-600'}`} dir="ltr">
                      {isAdd ? '+' : ''}{mov.qtyChange}
                    </span>
                  </td>

                  {/* الرصيد بعد الحركة */}
                  <td className="py-4 px-4 align-middle text-center text-[15px] font-black text-[#0F172A]">
                    {mov.balanceAfter}
                  </td>

                  {/* المرجع / السبب */}
                  <td className="py-4 px-4 align-middle text-center text-[12.5px] font-black text-slate-600" dir="ltr">
                    {mov.reference}
                  </td>

                  {/* التاريخ والوقت */}
                  <td className="py-4 px-6 align-middle text-center text-[12px] font-bold text-slate-500" dir="ltr">
                    {mov.date}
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