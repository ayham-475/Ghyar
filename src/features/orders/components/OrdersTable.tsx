'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ShieldAlert, Printer, PackageCheck, Send, Eye } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrdersTableProps {
  orders: Order[];
  totalOrdersCount?: number;
}

// ألوان دلالية مطابقة للصورة الأساسية للحالات
const STATUS_STYLES: Record<OrderStatus, string> = {
  'جديد': 'bg-[#DBEAFE] text-[#1D4ED8]',
  'قيد التجهيز': 'bg-[#FEF3C7] text-[#D97706]',
  'مكتمل': 'bg-[#D1FAE5] text-[#059669]',
  'جاهز للتسليم': 'bg-[#F3E8FF] text-[#9333EA]',
  'ملغي': 'bg-[#FEE2E2] text-[#DC2626]',
};

const REFERENCE_COLORS = {
  blue: 'text-[#0057FF]',
  slate: 'text-slate-500',
  red: 'text-red-600',
};

const PAYMENT_COLORS = {
  paid: 'text-[#059669]',
  cod: 'text-[#D97706]',
  settled: 'text-slate-500',
};

export const OrdersTable = ({ orders, totalOrdersCount = 245 }: OrdersTableProps) => {
  return (
    <div
      className="bg-white rounded-[20px] border border-slate-200/90 shadow-sm overflow-hidden flex flex-col"
      dir="rtl"
    >
      <div className="overflow-x-auto overflow-y-auto max-h-[480px] no-scrollbar">
        <table className="w-full text-right border-collapse min-w-[1050px]">
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <tr>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">رقم الطلب والتوافق</th>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">العميل والعنوان</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">المنتجات</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">الاستلام والدفع</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">التسوية (صافي الأرباح)</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">التاريخ والوقت</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">الحالة</th>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-center">الإجراء اللوجستي</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const isCancelled = order.status === 'ملغي';
              const refColor = REFERENCE_COLORS[order.referenceColor || 'blue'];
              const payColor = PAYMENT_COLORS[order.paymentType || 'paid'];

              return (
                <tr
                  key={order.subOrderId}
                  className={`transition-colors hover:bg-slate-50/70 ${
                    isCancelled ? 'bg-red-50/10' : 'bg-white'
                  }`}
                >
                  {/* 1. رقم الطلب و درع التوافق (Fitment) */}
                  <td className="py-4 px-5 align-middle">
                    <div className="flex items-center gap-2">
                      <p className="text-[15px] font-black text-[#0F172A] leading-snug" dir="ltr">
                        {order.subOrderId}
                      </p>
                      {/* درع التوافق يحمي التاجر */}
                      <div className="group relative flex items-center cursor-help">
                        {order.isFitmentVerified ? (
                          <ShieldCheck className="w-4 h-4 text-blue-500" />
                        ) : (
                          <ShieldAlert className="w-4 h-4 text-slate-300" />
                        )}
                        {/* Tooltip */}
                        <div className="absolute top-full right-0 mt-1 hidden group-hover:block w-48 p-2 bg-slate-800 text-white text-[10px] rounded-lg z-20 shadow-xl">
                          {order.isFitmentVerified 
                            ? "تم التحقق من التوافق برقم الهيكل (VIN). المنصة تتحمل المرتجع." 
                            : "شراء عشوائي. العميل يتحمل تكلفة الشحن العكسي عند عدم التوافق."}
                        </div>
                      </div>
                    </div>
                    <p className={`text-[11.5px] font-extrabold mt-1 ${refColor}`}>
                      {order.reference}
                    </p>
                    <p className="text-[9px] font-bold text-slate-400 mt-0.5" dir="ltr">
                      Parent: {order.parentOrderId}
                    </p>
                  </td>

                  {/* 2. العميل والعنوان */}
                  <td className="py-4 px-5 align-middle">
                    <p className="text-[14px] font-black text-[#0F172A] leading-snug">
                      {order.customerName}
                    </p>
                    <p className="text-[12px] font-bold text-slate-500 mt-1">
                      {order.customerAddress}
                    </p>
                  </td>

                  {/* 3. المنتجات */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span className="inline-flex items-center justify-center px-3.5 py-1.5 bg-[#F1F5F9] text-[#1E293B] rounded-full text-[12px] font-extrabold min-w-[82px]">
                      {order.productsCount}
                    </span>
                  </td>

                  {/* 4. الاستلام والدفع */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[13px] font-black text-[#0F172A]">
                      {order.deliveryType}
                    </p>
                    <p className={`text-[11.5px] font-extrabold mt-1 ${payColor}`}>
                      {order.paymentStatus}
                    </p>
                  </td>

                  {/* 5. التشريح المالي الدقيق (Net Payout) */}
                  <td className="py-3 px-4 align-middle text-center">
                    {!isCancelled ? (
                      <div className="flex flex-col items-center">
                        <span className="text-[12px] font-bold text-slate-400 line-through decoration-slate-300">
                          {order.subTotalAmount.toLocaleString()} ريال
                        </span>
                        <span className="text-[10px] font-extrabold text-red-500 my-0.5">
                          - عمولة ({order.platformCommission.toLocaleString()})
                        </span>
                        <span className="text-[15px] font-black text-[#059669] bg-emerald-50 px-2 py-0.5 rounded-md mt-0.5">
                          {order.netPayout.toLocaleString()} ريال
                        </span>
                      </div>
                    ) : (
                      <span className="text-[15px] font-black text-slate-400">
                        {order.subTotalAmount.toLocaleString()} ريال
                      </span>
                    )}
                  </td>

                  {/* 6. التاريخ والوقت */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[13px] font-extrabold text-[#1E293B] whitespace-nowrap">
                      <span>{order.date}</span>{' '}
                      <span className="text-slate-600">{order.time}</span>
                    </p>
                  </td>

                  {/* 7. الحالة */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-[12px] font-black min-w-[92px] ${
                        STATUS_STYLES[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* 8. الأزرار الديناميكية (Workflow Actions) */}
                  <td className="py-4 px-5 align-middle text-center">
                    {order.status === 'جديد' && (
                      <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-[#0057FF] text-white rounded-lg text-[12px] font-black hover:bg-blue-700 transition-colors shadow-sm">
                        <PackageCheck className="w-3.5 h-3.5" /> الموافقة وبدء التجهيز
                      </button>
                    )}
                    
                    {order.status === 'قيد التجهيز' && (
                      <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-orange-100 text-orange-700 border border-orange-200 rounded-lg text-[12px] font-black hover:bg-orange-200 transition-colors shadow-sm">
                        <Printer className="w-3.5 h-3.5" /> طباعة قائمة التجهيز
                      </button>
                    )}

                    {order.status === 'جاهز للتسليم' && (
                      <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[12px] font-black hover:bg-purple-200 transition-colors shadow-sm">
                        <Send className="w-3.5 h-3.5" /> إضافة بوليصة الشحن
                      </button>
                    )}

                    {(order.status === 'مكتمل' || order.status === 'ملغي') && (
                      <Link
                        href={`/orders/${order.subOrderId}`}
                        className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-[12px] font-black hover:bg-slate-50 transition-colors shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" /> عرض الفاتورة
                      </Link>
                    )}
                  </td>

                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* الترقيم السفلي Pagination */}
      <div className="border-t border-slate-100 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white">
        <p className="text-[13px] font-bold text-slate-500">
          عرض 1 إلى {orders.length} من أصل {totalOrdersCount} طلب مسجل
        </p>
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((page) => {
            const isActive = page === 1;
            return (
              <button
                key={page}
                type="button"
                className={`w-9 h-9 rounded-lg flex items-center justify-center text-[13px] font-black border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0057FF] text-white border-[#0057FF] shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {page}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};