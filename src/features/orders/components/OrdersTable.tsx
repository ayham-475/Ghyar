'use client';

import React from 'react';
import Link from 'next/link';
import { Order, OrderStatus } from '../types';

interface OrdersTableProps {
  orders: Order[];
  totalOrdersCount?: number;
}

// ألوان دلالية مطابقة تماماً للصورة (الخلفية والنص)
const STATUS_STYLES: Record<OrderStatus, string> = {
  'جديد': 'bg-[#DBEAFE] text-[#1D4ED8]',
  'قيد التجهيز': 'bg-[#FEF3C7] text-[#D97706]',
  'مكتمل': 'bg-[#D1FAE5] text-[#059669]',
  'جاهز للتسليم': 'bg-[#F3E8FF] text-[#9333EA]',
  'ملغي': 'bg-[#FEE2E2] text-[#DC2626]',
};

// ألوان المرجع تحت رقم الطلب
const REFERENCE_COLORS = {
  blue: 'text-[#0057FF]',
  slate: 'text-slate-500',
  red: 'text-red-600',
};

// ألوان حالة الدفع تحت نوع الاستلام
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
      {/* حاوية الجدول المزودة بسكرول عمودي وأفقي مع تثبيت الترويسة */}
      <div className="overflow-x-auto overflow-y-auto max-h-[500px] custom-scrollbar">
        <table className="w-full text-right border-collapse min-w-[950px]">
          
          {/* ترويسة الجدول الثابتة (Sticky Header) */}
          <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
            <tr>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">
                رقم الطلب
              </th>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">
                العميل والعنوان
              </th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                المنتجات
              </th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                الاستلام والدفع
              </th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                الإجمالي (ريال)
              </th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                التاريخ والوقت
              </th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                الحالة
              </th>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-center">
                الإجراء
              </th>
            </tr>
          </thead>

          {/* جسم الجدول */}
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const isCancelled = order.status === 'ملغي';
              const refColor = REFERENCE_COLORS[order.referenceColor || 'blue'];
              const payColor = PAYMENT_COLORS[order.paymentType || 'paid'];

              return (
                <tr
                  key={order.id}
                  className={`transition-colors hover:bg-slate-50/70 ${
                    isCancelled ? 'bg-red-50/10' : 'bg-white'
                  }`}
                >
                  {/* 1. رقم الطلب والمرجع */}
                  <td className="py-4 px-5 align-middle">
                    <p className="text-[15px] font-black text-[#0F172A] leading-snug" dir="ltr">
                      {order.id}
                    </p>
                    <p className={`text-[11.5px] font-extrabold mt-1 ${refColor}`}>
                      {order.reference}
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

                  {/* 3. عدد المنتجات (Badge دائرية) */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span className="inline-flex items-center justify-center px-3.5 py-1.5 bg-[#F1F5F9] text-[#1E293B] rounded-full text-[12px] font-extrabold min-w-[82px]">
                      {order.productsCount}
                    </span>
                  </td>

                  {/* 4. الاستلام والدفع (محاذاة وسطية كما في الصورة) */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[13px] font-black text-[#0F172A]">
                      {order.deliveryType}
                    </p>
                    <p className={`text-[11.5px] font-extrabold mt-1 ${payColor}`}>
                      {order.paymentStatus}
                    </p>
                  </td>

                  {/* 5. الإجمالي (ريال) */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p
                      className={`text-[15px] font-black ${
                        isCancelled ? 'text-slate-500' : 'text-[#0F172A]'
                      }`}
                    >
                      {order.totalAmount.toLocaleString()} ريال
                    </p>
                  </td>

                  {/* 6. التاريخ والوقت (في سطر واحد) */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[13px] font-extrabold text-[#1E293B] whitespace-nowrap">
                      <span>{order.date}</span>{' '}
                      <span className="text-slate-600">{order.time}</span>
                    </p>
                  </td>

                  {/* 7. شارة الحالة */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-[12px] font-black min-w-[92px] ${
                        STATUS_STYLES[order.status]
                      }`}
                    >
                      {order.status}
                    </span>
                  </td>

                  {/* 8. زر الإجراء (تفاصيل) */}
                  <td className="py-4 px-5 align-middle text-center">
                    <Link
                      href={`/orders/${order.id.replace('#', '')}`}
                      className="inline-flex items-center justify-center px-4 py-1.5 bg-white border border-slate-300 rounded-lg text-[12.5px] font-black text-[#0F172A] hover:bg-slate-50 hover:border-slate-400 transition-all shadow-2xs"
                    >
                      تفاصيل
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* شريط الترقيم السفلي (Pagination) ثابت أسفل الجدول */}
      <div className="border-t border-slate-100 px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white">
        {/* النص الوصفي على اليمين */}
        <p className="text-[13px] font-bold text-slate-500">
          عرض 1 إلى 6 من أصل {totalOrdersCount} طلب مسجل في المتجر
        </p>

        {/* أزرار الصفحات على اليسار بترتيب مطابق للصورة (1 يمين و 4 يسار) */}
        <div className="flex items-center gap-2">
          {[1, 2, 3, 4].map((page) => {
            const isActive = page === 1;
            return (
              <button
                key={page}
                type="button"
                className={`w-9 h-9 rounded-lg flex items-center justify-center text-[13px] font-black border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0057FF] text-white border-[#0057FF] shadow-sm shadow-blue-500/20'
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