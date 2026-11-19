'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Clock, User } from 'lucide-react';

interface OrderSummary {
  id: string;
  customer: string;
  amount: string;
  status: string;
  badgeStyle: string;
  dot: string;
  time: string;
}

const ORDERS: OrderSummary[] = [
  {
    id: '#1026',
    customer: 'محمد علي',
    amount: '275,000 ريال',
    status: 'جديد',
    badgeStyle: 'bg-blue-50 text-blue-700 border-blue-100',
    dot: 'bg-blue-600',
    time: '10:45 ص',
  },
  {
    id: '#1025',
    customer: 'أحمد صالح',
    amount: '320,000 ريال',
    status: 'قيد التجهيز',
    badgeStyle: 'bg-orange-50 text-orange-700 border-orange-100',
    dot: 'bg-orange-500',
    time: '09:30 ص',
  },
  {
    id: '#1024',
    customer: 'خالد محمد',
    amount: '180,000 ريال',
    status: 'مكتمل',
    badgeStyle: 'bg-emerald-50 text-emerald-700 border-emerald-100',
    dot: 'bg-emerald-500',
    time: '08:20 ص',
  },
  {
    id: '#1023',
    customer: 'علي حسن',
    amount: '210,000 ريال',
    status: 'جاهز للتسليم',
    badgeStyle: 'bg-purple-50 text-purple-700 border-purple-100',
    dot: 'bg-purple-600',
    time: '07:15 ص',
  },
];

export const RecentOrders = () => {
  return (
    <div
      className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-100 shadow-2xs h-full min-h-[340px] flex flex-col"
      dir="rtl"
    >
      {/* ترويسة البطاقة */}
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[15px] sm:text-[16px] font-black text-[#0F172A]">
          أحدث الطلبات
        </h3>
        <Link
          href="/dashboard/orders"
          className="text-[11.5px] font-extrabold text-blue-600 hover:text-blue-700 flex items-center gap-1 py-1"
        >
          <span>عرض الكل</span>
          <ArrowLeft className="w-3.5 h-3.5" />
        </Link>
      </div>

      {/* ================================================================= */}
      {/* 1. عرض البطاقات للهواتف (< 640px): بدون تمرير أفقي ومريح للمس    */}
      {/* ================================================================= */}
      <div className="sm:hidden space-y-2.5 flex-1">
        {ORDERS.map((order) => (
          <Link
            key={order.id}
            href={`/dashboard/orders/${order.id.replace('#', '')}`}
            className="block p-3.5 rounded-2xl bg-slate-50/70 hover:bg-slate-100/70 border border-slate-100 transition-colors active:scale-[0.99]"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${order.dot}`} />
                <span dir="ltr" className="font-black text-[13px] text-[#0F172A]">
                  {order.id}
                </span>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-extrabold border ${order.badgeStyle}`}
              >
                {order.status}
              </span>
            </div>

            <div className="flex items-center justify-between text-[12px]">
              <div className="flex items-center gap-1.5 text-slate-600 font-bold">
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>{order.customer}</span>
              </div>

              <span className="font-black text-[#0F172A]">{order.amount}</span>
            </div>

            <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-200/60 text-[10.5px] text-slate-400 font-bold">
              <span className="flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {order.time}
              </span>
              <span className="text-blue-600 font-extrabold flex items-center gap-0.5">
                التفاصيل <ArrowLeft className="w-3 h-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* ================================================================= */}
      {/* 2. عرض الجدول للتابلت والحاسوب (>= 640px)                         */}
      {/* ================================================================= */}
      <div className="hidden sm:block flex-1 overflow-x-auto">
        <table className="w-full text-right text-[12px]">
          <thead className="text-slate-400 font-bold border-b border-slate-100">
            <tr>
              <th className="pb-3 px-2 font-bold"># الطلب</th>
              <th className="pb-3 px-2 font-bold">العميل</th>
              <th className="pb-3 px-2 font-bold">المبلغ</th>
              <th className="pb-3 px-2 font-bold">الحالة</th>
              <th className="pb-3 px-2 font-bold">الوقت</th>
            </tr>
          </thead>
          <tbody className="font-extrabold text-slate-700 divide-y divide-slate-50">
            {ORDERS.map((order) => (
              <tr
                key={order.id}
                className="hover:bg-slate-50/80 transition-colors group"
              >
                <td className="py-3.5 px-2 text-[#0F172A]">
                  <Link
                    href={`/dashboard/orders/${order.id.replace('#', '')}`}
                    className="inline-flex items-center gap-1.5 group-hover:text-blue-600 transition-colors"
                  >
                    <span className={`w-2 h-2 rounded-full ${order.dot}`} />
                    <span dir="ltr">{order.id}</span>
                  </Link>
                </td>
                <td className="py-3.5 px-2">{order.customer}</td>
                <td className="py-3.5 px-2 text-[#0F172A]">{order.amount}</td>
                <td className="py-3.5 px-2">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-extrabold border ${order.badgeStyle}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="py-3.5 px-2 text-slate-400 font-bold">
                  {order.time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};