import React from 'react';
import { MovementsFilterBar } from './MovementsFilterBar';
import { MovementsTable } from './MovementsTable';
import { InventoryMovement } from '../types';

// بيانات مطابقة للصورة تماماً
const MOVEMENTS_MOCK: InventoryMovement[] = [
  { id: 'MOV-1', warehouse: 'الرئيسي', type: 'إضافة (توريد)', itemName: 'فلتر زيت محرك', itemSku: 'FLT-90915-YZ', qtyChange: 50, balanceAfter: 50, reference: 'أمر شراء #204-PO', date: '12/05/24' },
  { id: 'MOV-2', warehouse: 'الرئيسي', type: 'صرف (مبيعات)', itemName: 'بلاطات فرامل أمامي', itemSku: 'BRK-04465-TY', qtyChange: -20, balanceAfter: 120, reference: 'طلب مبيعات #1026', date: '12/05/24' },
  { id: 'MOV-3', warehouse: 'الرئيسي', type: 'إضافة (توريد)', itemName: 'سير محرك خارجي', itemSku: 'BLT-90916-02', qtyChange: 30, balanceAfter: 38, reference: 'أمر شراء #203-PO', date: '12/05/24' },
  { id: 'MOV-4', warehouse: 'الرئيسي', type: 'صرف (مبيعات)', itemName: 'مساعدات أمامية غاز', itemSku: 'SHK-48510-8Z', qtyChange: -10, balanceAfter: 0, reference: 'طلب مبيعات #1025', date: '12/05/24' },
  { id: 'MOV-5', warehouse: 'الرئيسي', type: 'إضافة (توريد)', itemName: 'مضخة مياه محرك', itemSku: 'WMP-16100-39', qtyChange: 40, balanceAfter: 65, reference: 'أمر شراء #201-PO', date: '12/05/24' },
  { id: 'MOV-6', warehouse: 'الرئيسي', type: 'إضافة (توريد)', itemName: 'مضخة مياه محرك', itemSku: 'WMP-16100-39', qtyChange: 40, balanceAfter: 65, reference: 'أمر شراء #201-PO', date: '12/05/24' },
  { id: 'MOV-7', warehouse: 'الرئيسي', type: 'إضافة (توريد)', itemName: 'مضخة مياه محرك', itemSku: 'WMP-16100-39', qtyChange: 40, balanceAfter: 65, reference: 'أمر شراء #201-PO', date: '12/05/24' },
  { id: 'MOV-8', warehouse: 'الرئيسي', type: 'إضافة (توريد)', itemName: 'مضخة مياه محرك', itemSku: 'WMP-16100-39', qtyChange: 40, balanceAfter: 65, reference: 'أمر شراء #201-PO', date: '12/05/24' },
];

export const MovementsTab = () => {
  return (
    <div className="space-y-4">
      <MovementsFilterBar />
      <MovementsTable movements={MOVEMENTS_MOCK} />
    </div>
  );
};