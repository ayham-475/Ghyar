'use client';

import React from 'react';
import { Plus, FileSpreadsheet, Download, FileText, ShieldCheck, UserCheck } from 'lucide-react';
import { InventoryTabType, UserRole } from '../types';
import Link from 'next/link';

interface InventorySubHeaderProps {
  activeTab: InventoryTabType;
  onTabChange: (tab: InventoryTabType) => void;
  alertsCount: number;
  userRole: UserRole;
  onRoleChange: (role: UserRole) => void;
  onExportPO?: () => void;
  onQuickAdjustment?: () => void;
}

export const InventorySubHeader = ({
  activeTab,
  onTabChange,
  alertsCount,
  userRole,
  onRoleChange,
  onExportPO,
  onQuickAdjustment,
}: InventorySubHeaderProps) => {
  return (
    <div className="space-y-3" dir="rtl">
      {/* شريط محاكاة الصلاحيات (Role-Based Access Control) */}
      <div className="flex items-center justify-between bg-slate-900 text-white px-4 py-2 rounded-xl text-[11.5px]">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="font-bold text-slate-300">وضع الحماية والصلاحيات (جدول store_staff):</span>
          <span className="font-black text-amber-400">
            {userRole === 'owner'
              ? 'مالك المتجر (رؤية كاملة للتكاليف والأرباح السرية)'
              : 'أمين المستودع (صلاحية لوجستية فقط - التكاليف مخفية)'}
          </span>
        </div>
        <div className="flex items-center gap-1.5 bg-slate-800 p-1 rounded-lg">
          <button
            type="button"
            onClick={() => onRoleChange('owner')}
            className={`px-3 py-1 rounded-md font-black transition-all cursor-pointer ${
              userRole === 'owner' ? 'bg-[#0057FF] text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            مالك المتجر
          </button>
          <button
            type="button"
            onClick={() => onRoleChange('staff')}
            className={`flex items-center gap-1 px-3 py-1 rounded-md font-black transition-all cursor-pointer ${
              userRole === 'staff' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            أمين المستودع
          </button>
        </div>
      </div>

      {/* الشريط الرئيسي للتبويبات والأزرار */}
      <div className="flex flex-wrap items-center justify-between gap-4">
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
        <div className="flex flex-wrap items-center gap-2.5">
          {/* أزرار تبويب: جرد المخزون الكلي */}
          {activeTab === 'all' && (
            <>
              <button
                type="button"
                onClick={() => alert('فتح نافذة رفع ملف Excel/CSV لتحديث آلاف القطع دفعة واحدة')}
                className="flex items-center gap-1.5 px-3.5 py-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[12.5px] font-black text-emerald-700 hover:bg-emerald-100 transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4" />
                <span>استيراد Excel</span>
              </button>

              <button
                type="button"
                onClick={() => alert('جاري تصدير بيانات الجرد الكلي إلى ملف CSV...')}
                className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-slate-200 rounded-xl text-[12.5px] font-black text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>تصدير</span>
              </button>

              <button
                type="button"
                onClick={onQuickAdjustment}
                className="px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-[12.5px] font-black text-[#0F172A] hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer"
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
                onClick={() => alert('فتح نموذج تسجيل حركة صرف مخزني (مع توثيق اسم الموظف المنفذ)')}
                className="px-5 py-2.5 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-red-600 hover:bg-red-50 transition-colors shadow-2xs cursor-pointer"
              >
                - تسجيل حركة صرف / إتلاف
              </button>
              <button
                type="button"
                onClick={() => alert('فتح نموذج تسجيل توريد بضاعة جديدة للمستودع')}
                className="px-5 py-2.5 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
              >
                + تسجيل حركة إضافة (توريد)
              </button>
            </>
          )}

          {/* أزرار تبويب: تنبيهات النواقص */}
          {activeTab === 'alerts' && (
            <>
              <button
                type="button"
                onClick={onExportPO}
                className="flex items-center gap-2 px-4 py-2.5 bg-white border-2 border-[#0F172A] text-[#0F172A] hover:bg-slate-50 rounded-xl text-[13px] font-black transition-colors cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#0057FF]" />
                <span>تصدير أمر شراء للموردين (PO PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => alert('تم فتح معالج التغذية السريعة لجميع الأصناف الـ 8 الناقصة')}
                className="px-5 py-2.5 bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[13px] font-black transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
              >
                تغذية جميع النواقص دفعة واحدة
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};