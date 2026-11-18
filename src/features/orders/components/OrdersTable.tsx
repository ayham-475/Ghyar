'use client';

import React from 'react';
import Link from 'next/link';
import { Printer, PackageCheck, Send, Eye } from 'lucide-react';
import { Order } from '../types'; // تأكد من استيراد الواجهة المحدثة

interface OrdersTableProps {
  orders: Order[];
  totalOrdersCount?: number;
}

// قواميس ترجمة وتلوين حالات الطلب القادمة باللغة الإنجليزية
const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-[#DBEAFE] text-[#1D4ED8]',
  confirmed: 'bg-[#FEF3C7] text-[#D97706]',
  shipped: 'bg-[#F3E8FF] text-[#9333EA]',
  delivered: 'bg-[#D1FAE5] text-[#059669]',
  cancelled: 'bg-[#FEE2E2] text-[#DC2626]',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'جديد',
  confirmed: 'قيد التجهيز',
  shipped: 'جاهز للتسليم',
  delivered: 'مكتمل',
  cancelled: 'ملغي',
};

// قواميس لطرق وحالات الدفع
const PAYMENT_LABELS: Record<string, string> = {
  bank_transfer: 'حوالة بنكية',
  cod: 'دفع عند الاستلام',
};

const PAYMENT_STATUS_COLORS: Record<string, string> = {
  paid: 'text-[#059669]', // أخضر (مدفوع)
  unpaid: 'text-[#DC2626]', // أحمر (غير مدفوع)
  pending: 'text-[#D97706]', // برتقالي (معلق)
};

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  paid: 'مدفوع',
  unpaid: 'غير مدفوع',
  pending: 'بانتظار التأكيد',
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
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">رقم الطلب والتسعيرة</th>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">العميل والعنوان</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">الاستلام والدفع</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">التسوية (صافي الأرباح)</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">التاريخ والوقت</th>
              <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">الحالة</th>
              <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-center">الإجراء اللوجستي</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => {
              const isCancelled = order.order_status === 'cancelled';
              
              // تحويل التاريخ (ISO) إلى صيغة مقروءة
              const dateObj = new Date(order.created_at);
              const formattedDate = dateObj.toLocaleDateString('ar-SA');
              const formattedTime = dateObj.toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' });

              return (
                <tr
                  key={order.id}
                  className={`transition-colors hover:bg-slate-50/70 ${
                    isCancelled ? 'bg-red-50/10' : 'bg-white'
                  }`}
                >
                  {/* 1. رقم الطلب والتسعيرة */}
                  <td className="py-4 px-5 align-middle">
                    <p className="text-[15px] font-black text-[#0F172A] leading-snug" dir="ltr">
                      {order.order_code}
                    </p>
                    <p className="text-[11.5px] font-extrabold mt-1 text-slate-500">
                      تسعيرة رقم: Q-{order.quote_id}
                    </p>
                  </td>

                  {/* 2. العميل والعنوان */}
                  <td className="py-4 px-5 align-middle">
                    <p className="text-[14px] font-black text-[#0F172A] leading-snug">
                      عميل #{order.user_id}
                    </p>
                    <p className="text-[12px] font-bold text-slate-500 mt-1 max-w-[200px] truncate" title={order.delivery_address}>
                      {order.delivery_address}
                    </p>
                  </td>

                  {/* 3. الاستلام والدفع */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[13px] font-black text-[#0F172A]">
                      {order.fulfillment_type === 'delivery' ? 'توصيل' : 'استلام من الفرع'}
                    </p>
                    <p className={`text-[11.5px] font-extrabold mt-1 ${PAYMENT_STATUS_COLORS[order.payment_status] || 'text-slate-500'}`}>
                      {PAYMENT_STATUS_LABELS[order.payment_status] || order.payment_status}
                      <span className="text-slate-400 text-[9px] mr-1 block">
                        ({PAYMENT_LABELS[order.payment_method] || order.payment_method})
                      </span>
                    </p>
                  </td>

                  {/* 4. التشريح المالي الدقيق */}
                  <td className="py-3 px-4 align-middle text-center">
                    {!isCancelled ? (
                      <div className="flex flex-col items-center">
                        <span className="text-[12px] font-bold text-slate-400 line-through decoration-slate-300">
                          {(order.total_amount_yer || 0).toLocaleString()} ريال
                        </span>
                        <span className="text-[10px] font-extrabold text-red-500 my-0.5">
                          - عمولة ({(order.commission_amount || 0).toLocaleString()})
                        </span>
                        <span className="text-[15px] font-black text-[#059669] bg-emerald-50 px-2 py-0.5 rounded-md mt-0.5">
                          {((order.total_amount_yer || 0) - (order.commission_amount || 0)).toLocaleString()} ريال
                        </span>
                      </div>
                    ) : (
                      <span className="text-[15px] font-black text-slate-400">
                        {(order.total_amount_yer || 0).toLocaleString()} ريال
                      </span>
                    )}
                  </td>

                  {/* 5. التاريخ والوقت */}
                  <td className="py-4 px-4 align-middle text-center">
                    <p className="text-[13px] font-extrabold text-[#1E293B] whitespace-nowrap">
                      <span>{formattedDate}</span>{' '}
                      <span className="text-slate-600">{formattedTime}</span>
                    </p>
                  </td>

                  {/* 6. الحالة */}
                  <td className="py-4 px-4 align-middle text-center">
                    <span
                      className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-[12px] font-black min-w-[92px] ${
                        STATUS_STYLES[order.order_status] || 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {STATUS_LABELS[order.order_status] || order.order_status}
                    </span>
                  </td>

                  {/* 7. الأزرار الديناميكية (Workflow Actions) */}
                  <td className="py-4 px-5 align-middle text-center">
                    {order.order_status === 'pending' && (
                      <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-[#0057FF] text-white rounded-lg text-[12px] font-black hover:bg-blue-700 transition-colors shadow-sm">
                        <PackageCheck className="w-3.5 h-3.5" /> الموافقة وبدء التجهيز
                      </button>
                    )}
                    
                    {order.order_status === 'confirmed' && (
                      <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-orange-100 text-orange-700 border border-orange-200 rounded-lg text-[12px] font-black hover:bg-orange-200 transition-colors shadow-sm">
                        <Printer className="w-3.5 h-3.5" /> طباعة قائمة التجهيز
                      </button>
                    )}

                    {order.order_status === 'shipped' && (
                      <button className="w-full flex items-center justify-center gap-1.5 px-3 py-2 bg-purple-100 text-purple-700 border border-purple-200 rounded-lg text-[12px] font-black hover:bg-purple-200 transition-colors shadow-sm">
                        <Send className="w-3.5 h-3.5" /> إضافة بوليصة الشحن
                      </button>
                    )}

                    {(order.order_status === 'delivered' || order.order_status === 'cancelled') && (
                      <Link
                        href={`/orders/${order.order_code}`}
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