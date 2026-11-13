// src/features/inventory/components/MovementsTab.tsx
'use client';

import React, { useState, useMemo } from 'react';
import { Search, Calendar, ChevronDown, X } from 'lucide-react';
import { MovementsTable } from './MovementsTable';
import { InventoryMovement } from '../types';

const MOVEMENTS_MOCK: InventoryMovement[] = [
  {
    id: 'MOV-1',
    warehouse: 'الرئيسي',
    type: 'إضافة (توريد)',
    itemName: 'فلتر زيت محرك أصلي',
    itemSku: 'FLT-90915-YZ',
    qtyChange: 50,
    balanceAfter: 50,
    reference: 'PO-204# أمر شراء',
    referenceType: 'po',
    referenceId: '204',
    staffName: 'صالح الهمداني',
    staffRole: 'أمين المستودع',
    date: '2026-05-12',
    time: '09:15 ص',
  },
  {
    id: 'MOV-2',
    warehouse: 'الرئيسي',
    type: 'صرف (مبيعات)',
    itemName: 'بلاطات فرامل أمامي',
    itemSku: 'BRK-04465-TY',
    qtyChange: -20,
    balanceAfter: 120,
    reference: 'طلب مبيعات #SUB-1026-A',
    referenceType: 'order',
    referenceId: 'SUB-1026-A',
    staffName: 'نظام التوجيه الآلي',
    staffRole: 'مبيعات المنصة',
    date: '2026-05-12',
    time: '10:45 ص',
  },
  {
    id: 'MOV-3',
    warehouse: 'الرئيسي',
    type: 'إضافة (توريد)',
    itemName: 'سير محرك خارجي',
    itemSku: 'BLT-90916-02',
    qtyChange: 30,
    balanceAfter: 38,
    reference: 'PO-203# أمر شراء',
    referenceType: 'po',
    referenceId: '203',
    staffName: 'صالح الهمداني',
    staffRole: 'أمين المستودع',
    date: '2026-05-12',
    time: '11:30 ص',
  },
  {
    id: 'MOV-4',
    warehouse: 'الرئيسي',
    type: 'صرف (مبيعات)',
    itemName: 'مساعدات أمامية غاز',
    itemSku: 'SHK-48510-8Z',
    qtyChange: -10,
    balanceAfter: 0,
    reference: 'طلب مبيعات #SUB-1025-B',
    referenceType: 'order',
    referenceId: 'SUB-1025-B',
    staffName: 'نظام التوجيه الآلي',
    staffRole: 'مبيعات المنصة',
    date: '2026-05-12',
    time: '01:20 م',
  },
  {
    id: 'MOV-5',
    warehouse: 'الرئيسي',
    type: 'تسوية جرد',
    itemName: 'بواجي إشعال ليزر',
    itemSku: 'SPK-90919-01',
    qtyChange: -2,
    balanceAfter: 0,
    reference: 'ADJ-88# تسوية جرد',
    referenceType: 'adjustment',
    referenceId: '88',
    staffName: 'أحمد العريفي',
    staffRole: 'مالك المتجر',
    notes: 'تلف العبوة بسبب الرطوبة أثناء التخزين',
    date: '2026-05-12',
    time: '04:10 م',
  },
  {
    id: 'MOV-6',
    warehouse: 'الرئيسي',
    type: 'إضافة (توريد)',
    itemName: 'مضخة مياه محرك',
    itemSku: 'WMP-16100-39',
    qtyChange: 40,
    balanceAfter: 65,
    reference: 'PO-201# أمر شراء',
    referenceType: 'po',
    referenceId: '201',
    staffName: 'صالح الهمداني',
    staffRole: 'أمين المستودع',
    date: '2026-05-11',
    time: '05:00 م',
  },
];

export const MovementsTab = () => {
  const [warehouse, setWarehouse] = useState('الكل');
  const [operationType, setOperationType] = useState('الكل');
  const [search, setSearch] = useState('');

  const filteredMovements = useMemo(() => {
    return MOVEMENTS_MOCK.filter((mov) => {
      const matchWarehouse = warehouse === 'الكل' || mov.warehouse === warehouse;
      const matchType = operationType === 'الكل' || mov.type === operationType;
      const matchSearch =
        search.trim() === '' ||
        mov.itemName.includes(search) ||
        mov.itemSku.toLowerCase().includes(search.toLowerCase()) ||
        mov.staffName.includes(search) ||
        mov.reference.toLowerCase().includes(search.toLowerCase());

      return matchWarehouse && matchType && matchSearch;
    });
  }, [warehouse, operationType, search]);

  return (
    <div className="space-y-4" dir="rtl">
      {/* شريط فلاتر سجل الحركات */}
      <div className="bg-white rounded-2xl border border-slate-200/90 p-3 flex flex-wrap items-center gap-3 shadow-2xs">
        <div className="relative min-w-[160px]">
          <select
            value={warehouse}
            onChange={(e) => setWarehouse(e.target.value)}
            className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer"
          >
            <option value="الكل">المستودع: الكل</option>
            <option value="الرئيسي">المستودع: الرئيسي</option>
            <option value="الفرع">المستودع: الفرع</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
        </div>

        <div className="flex-1 min-w-[220px] relative">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="تصفية حسب الصنف، SKU، رقم المرجع، أو اسم الموظف..."
            className="w-full h-10 pr-10 pl-4 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold text-slate-700"
          />
          <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
        </div>

        <div className="relative min-w-[160px]">
          <select
            value={operationType}
            onChange={(e) => setOperationType(e.target.value)}
            className="w-full h-10 appearance-none bg-[#F8FAFC] border border-slate-200 rounded-xl pr-3.5 pl-8 text-[12px] font-black text-slate-700 outline-none focus:border-[#0057FF] cursor-pointer"
          >
            <option value="الكل">العملية: الكل</option>
            <option value="إضافة (توريد)">إضافة (توريد)</option>
            <option value="صرف (مبيعات)">صرف (مبيعات)</option>
            <option value="تسوية جرد">تسوية جرد</option>
          </select>
          <ChevronDown className="w-4 h-4 text-slate-400 absolute left-2.5 top-3 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2 bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 h-10">
          <span className="text-[11px] font-bold text-slate-400">من:</span>
          <span className="text-[12px] font-black text-[#0F172A]" dir="ltr">01/05/26</span>
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
        </div>

        <div className="flex items-center gap-2 bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 h-10">
          <span className="text-[11px] font-bold text-slate-400">إلى:</span>
          <span className="text-[12px] font-black text-[#0F172A]" dir="ltr">14/05/26</span>
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
        </div>

        {(warehouse !== 'الكل' || operationType !== 'الكل' || search !== '') && (
          <button
            type="button"
            onClick={() => {
              setWarehouse('الكل');
              setOperationType('الكل');
              setSearch('');
            }}
            className="h-10 px-4 bg-red-50 text-red-600 border border-red-200 rounded-xl text-[12px] font-black flex items-center gap-1 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" /> مسح
          </button>
        )}
      </div>

      <MovementsTable movements={filteredMovements} />
    </div>
  );
};