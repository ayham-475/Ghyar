

'use client';

import React from 'react';
import Link from 'next/link';
import {
  Printer,
  PackageCheck,
  Send,
  Eye,
  MapPin,
  Clock,
  User,
  Truck,
  Store,
  PackageSearch,
} from 'lucide-react';
import { Order } from '../types';

interface OrdersTableProps {
  orders: Order[];
  totalOrdersCount?: number;
  onResetFilters?: () => void;
}

const STATUS_STYLES: Record<string, string> = {
  pending: 'bg-[#DBEAFE] text-[#1D4ED8] border-blue-200',
  confirmed: 'bg-[#FEF3C7] text-[#D97706] border-amber-200',
  shipped: 'bg-[#F3E8FF] text-[#9333EA] border-purple-200',
  delivered: 'bg-[#D1FAE5] text-[#059669] border-emerald-200',
  cancelled: 'bg-[#FEE2E2] text-[#DC2626] border-red-200',
};

const STATUS_LABELS: Record<string, string> = {
  pending: 'جديد',
  confirmed: 'قيد التجهيز',
  shipped: 'جاهز للتسليم',
  delivered: 'مكتمل',
  cancelled: 'ملغي',
};

const PAYMENT_LABELS: Record<string, string> = {
  bank_transfer: 'حوالة بنكية',
  cod: 'عند الاستلام',
};

const PAYMENT_STATUS_COLORS: Record<string, string> = {
  paid: 'text-[#059669]',
  unpaid: 'text-[#DC2626]',
  pending: 'text-[#D97706]',
};

const PAYMENT_STATUS_LABELS: Record<string, string> = {
  paid: 'مدفوع',
  unpaid: 'غير مدفوع',
  pending: 'بانتظار التأكيد',
};

function OrderWorkflowAction({
  order,
  compact = false,
}: {
  order: Order;
  compact?: boolean;
}) {
  const baseClass = compact
    ? 'h-9 px-3.5 rounded-xl text-[11.5px] font-black flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] cursor-pointer shrink-0'
    : 'w-full flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-[12px] font-black transition-colors shadow-2xs cursor-pointer';

  if (order.order_status === 'pending') {
    return (
      <button
        type="button"
        className={`${baseClass} bg-[#0057FF] text-white hover:bg-blue-700 shadow-sm shadow-blue-500/20`}
      >
        <PackageCheck className="w-3.5 h-3.5" />
        <span>{compact ? 'موافقة وتجهيز' : 'الموافقة وبدء التجهيز'}</span>
      </button>
    );
  }

  if (order.order_status === 'confirmed') {
    return (
      <button
        type="button"
        className={`${baseClass} bg-orange-100 text-orange-700 border border-orange-200 hover:bg-orange-200`}
      >
        <Printer className="w-3.5 h-3.5" />
        <span>{compact ? 'قائمة التجهيز' : 'طباعة قائمة التجهيز'}</span>
      </button>
    );
  }

  if (order.order_status === 'shipped') {
    return (
      <button
        type="button"
        className={`${baseClass} bg-purple-100 text-purple-700 border border-purple-200 hover:bg-purple-200`}
      >
        <Send className="w-3.5 h-3.5" />
        <span>{compact ? 'بوليصة الشحن' : 'إضافة بوليصة الشحن'}</span>
      </button>
    );
  }

  return (
    <Link
      href={`/orders/${order.order_code}`}
      className={`${baseClass} bg-white border border-slate-300 text-slate-700 hover:bg-slate-50`}
    >
      <Eye className="w-3.5 h-3.5" />
      <span>عرض الفاتورة</span>
    </Link>
  );
}

export const OrdersTable = ({
  orders,
  totalOrdersCount = 245,
  onResetFilters,
}: OrdersTableProps) => {
  if (orders.length === 0) {
    return (
      <div
        className="bg-white rounded-2xl border border-slate-200/90 p-10 text-center shadow-2xs"
        dir="rtl"
      >
        <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-3">
          <PackageSearch className="w-7 h-7" />
        </div>
        <h3 className="text-base font-black text-[#0F172A] mb-1">
          لا توجد طلبات مطابقة
        </h3>
        <p className="text-xs font-bold text-slate-500 mb-5">
          جرّب تغيير خيارات الفلترة أو البحث برقم طلب آخر
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="px-5 py-2.5 rounded-xl bg-[#0057FF] text-white text-xs font-black hover:bg-blue-700 transition-colors cursor-pointer"
          >
            عرض جميع الطلبات
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4" dir="rtl">
      {/* ================================================================= */}
      {/* 1. عرض البطاقات للهواتف والتابلت (< 1024px) مع سكرول ناعم ومخفي   */}
      {/* ================================================================= */}
      <div
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
        className="lg:hidden max-h-[68dvh] overflow-y-auto overscroll-contain scroll-smooth grid grid-cols-1 md:grid-cols-2 gap-3 pb-1 [&::-webkit-scrollbar]:hidden"
      >
        {orders.map((order) => {
          const isCancelled = order.order_status === 'cancelled';
          const total = order.total_amount_yer || 0;
          const commission = order.commission_amount || 0;
          const netProfit = total - commission;

          const dateObj = new Date(order.created_at);
          const formattedDate = dateObj.toLocaleDateString('ar-SA');
          const formattedTime = dateObj.toLocaleTimeString('ar-SA', {
            hour: '2-digit',
            minute: '2-digit',
          });

          return (
            <div
              key={order.id}
              className={`rounded-2xl border p-4 shadow-2xs transition-all flex flex-col justify-between gap-3 ${
                isCancelled
                  ? 'bg-red-50/20 border-red-200/70'
                  : 'bg-white border-slate-200/90 hover:border-blue-200'
              }`}
            >
              {/* رأس البطاقة */}
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <Link
                      href={`/orders/${order.order_code}`}
                      dir="ltr"
                      className="text-[15px] font-black text-[#0F172A] hover:text-blue-600 transition-colors"
                    >
                      {order.order_code}
                    </Link>
                    <span className="text-[11px] font-extrabold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md">
                      Q-{order.quote_id}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 mt-1">
                    <Clock className="w-3 h-3" />
                    <span>
                      {formattedDate} • {formattedTime}
                    </span>
                  </div>
                </div>

                <span
                  className={`px-3 py-1 rounded-xl text-[11px] font-black border shrink-0 ${
                    STATUS_STYLES[order.order_status] ||
                    'bg-slate-100 text-slate-600 border-slate-200'
                  }`}
                >
                  {STATUS_LABELS[order.order_status] || order.order_status}
                </span>
              </div>

              {/* بيانات العميل والاستلام */}
              <div className="bg-slate-50/80 rounded-xl p-2.5 border border-slate-100 space-y-1.5 text-[12px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-1.5 font-extrabold text-slate-800">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    عميل #{order.user_id}
                  </span>

                  <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-slate-600 bg-white px-2 py-0.5 rounded-md border border-slate-200/70">
                    {order.fulfillment_type === 'delivery' ? (
                      <>
                        <Truck className="w-3 h-3 text-blue-600" /> توصيل
                      </>
                    ) : (
                      <>
                        <Store className="w-3 h-3 text-amber-600" /> استلام من الفرع
                      </>
                    )}
                  </span>
                </div>

                {order.delivery_address && (
                  <p className="flex items-center gap-1.5 text-[11.5px] font-bold text-slate-500 truncate">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{order.delivery_address}</span>
                  </p>
                )}
              </div>

              {/* شريط التشريح المالي */}
              {!isCancelled ? (
                <div className="grid grid-cols-3 gap-1.5 bg-slate-50/60 rounded-xl p-2 border border-slate-100 text-center">
                  <div>
                    <span className="block text-[10px] font-bold text-slate-400">
                      الإجمالي
                    </span>
                    <span className="text-[11.5px] font-extrabold text-slate-500 line-through">
                      {total.toLocaleString()}
                    </span>
                  </div>
                  <div className="border-x border-slate-200/70">
                    <span className="block text-[10px] font-bold text-slate-400">
                      العمولة
                    </span>
                    <span className="text-[11.5px] font-extrabold text-red-500">
                      -{commission.toLocaleString()}
                    </span>
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold text-emerald-700">
                      صافي ربحك
                    </span>
                    <span className="text-[12.5px] font-black text-[#059669]">
                      {netProfit.toLocaleString()} ر.ي
                    </span>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 rounded-xl px-3 py-2 flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-400">
                    قيمة الطلب الملغي:
                  </span>
                  <span className="font-black text-slate-400">
                    {total.toLocaleString()} ريال
                  </span>
                </div>
              )}

              {/* تذييل البطاقة */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100">
                <div className="min-w-0">
                  <span
                    className={`block text-[11.5px] font-black ${
                      PAYMENT_STATUS_COLORS[order.payment_status] ||
                      'text-slate-600'
                    }`}
                  >
                    {PAYMENT_STATUS_LABELS[order.payment_status] ||
                      order.payment_status}
                  </span>
                  <span className="block text-[10px] font-bold text-slate-400 truncate">
                    {PAYMENT_LABELS[order.payment_method] ||
                      order.payment_method}
                  </span>
                </div>

                <OrderWorkflowAction order={order} compact={true} />
              </div>
            </div>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* 2. عرض الجدول للحاسوب (>= 1024px) مع سكرول ناعم ومخفي           */}
      {/* ================================================================= */}
      <div className="hidden lg:flex bg-white rounded-[20px] border border-slate-200/90 shadow-sm overflow-hidden flex-col">
        <div
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          className="overflow-x-auto overflow-y-auto max-h-[520px] overscroll-contain scroll-smooth [&::-webkit-scrollbar]:hidden"
        >
          <table className="w-full text-right border-collapse min-w-[1020px]">
            <thead className="bg-[#F8FAFC] sticky top-0 z-10 border-b border-slate-200/80 shadow-[0_1px_2px_rgba(0,0,0,0.02)]">
              <tr>
                <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">
                  رقم الطلب والتسعيرة
                </th>
                <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-right">
                  العميل والعنوان
                </th>
                <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                  الاستلام والدفع
                </th>
                <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                  التسوية (صافي الأرباح)
                </th>
                <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                  التاريخ والوقت
                </th>
                <th className="py-4 px-4 text-[13px] font-extrabold text-slate-600 text-center">
                  الحالة
                </th>
                <th className="py-4 px-5 text-[13px] font-extrabold text-slate-600 text-center">
                  الإجراء اللوجستي
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {orders.map((order) => {
                const isCancelled = order.order_status === 'cancelled';

                const dateObj = new Date(order.created_at);
                const formattedDate = dateObj.toLocaleDateString('ar-SA');
                const formattedTime = dateObj.toLocaleTimeString('ar-SA', {
                  hour: '2-digit',
                  minute: '2-digit',
                });

                return (
                  <tr
                    key={order.id}
                    className={`transition-colors hover:bg-slate-50/70 ${
                      isCancelled ? 'bg-red-50/10' : 'bg-white'
                    }`}
                  >
                    {/* 1. رقم الطلب والتسعيرة */}
                    <td className="py-4 px-5 align-middle">
                      <Link
                        href={`/orders/${order.order_code}`}
                        className="text-[15px] font-black text-[#0F172A] hover:text-blue-600 transition-colors leading-snug block"
                        dir="ltr"
                      >
                        {order.order_code}
                      </Link>
                      <p className="text-[11.5px] font-extrabold mt-1 text-slate-500">
                        تسعيرة رقم: Q-{order.quote_id}
                      </p>
                    </td>

                    {/* 2. العميل والعنوان */}
                    <td className="py-4 px-5 align-middle">
                      <p className="text-[14px] font-black text-[#0F172A] leading-snug">
                        عميل #{order.user_id}
                      </p>
                      <p
                        className="text-[12px] font-bold text-slate-500 mt-1 max-w-[200px] truncate"
                        title={order.delivery_address}
                      >
                        {order.delivery_address}
                      </p>
                    </td>

                    {/* 3. الاستلام والدفع */}
                    <td className="py-4 px-4 align-middle text-center">
                      <p className="text-[13px] font-black text-[#0F172A]">
                        {order.fulfillment_type === 'delivery'
                          ? 'توصيل'
                          : 'استلام من الفرع'}
                      </p>
                      <p
                        className={`text-[11.5px] font-extrabold mt-1 ${
                          PAYMENT_STATUS_COLORS[order.payment_status] ||
                          'text-slate-500'
                        }`}
                      >
                        {PAYMENT_STATUS_LABELS[order.payment_status] ||
                          order.payment_status}
                        <span className="text-slate-400 text-[10px] mr-1 block">
                          (
                          {PAYMENT_LABELS[order.payment_method] ||
                            order.payment_method}
                          )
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
                            - عمولة (
                            {(order.commission_amount || 0).toLocaleString()})
                          </span>
                          <span className="text-[15px] font-black text-[#059669] bg-emerald-50 px-2.5 py-0.5 rounded-md mt-0.5">
                            {(
                              (order.total_amount_yer || 0) -
                              (order.commission_amount || 0)
                            ).toLocaleString()}{' '}
                            ريال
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
                        className={`inline-flex items-center justify-center px-3.5 py-1.5 rounded-xl text-[12px] font-black min-w-[92px] border ${
                          STATUS_STYLES[order.order_status] ||
                          'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {STATUS_LABELS[order.order_status] ||
                          order.order_status}
                      </span>
                    </td>

                    {/* 7. الأزرار الديناميكية */}
                    <td className="py-4 px-5 align-middle text-center">
                      <OrderWorkflowAction order={order} />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* ================================================================= */}
      {/* 3. الترقيم السفلي المتجاوب لجميع الشاشات                           */}
      {/* ================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200/80 px-4 sm:px-6 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xs">
        <p className="text-xs sm:text-[13px] font-bold text-slate-500">
          عرض <strong className="text-slate-800">1</strong> إلى{' '}
          <strong className="text-slate-800">{orders.length}</strong> من أصل{' '}
          <strong className="text-slate-800">{totalOrdersCount}</strong> طلب مسجل
        </p>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {[1, 2, 3, 4].map((page) => {
            const isActive = page === 1;
            return (
              <button
                key={page}
                type="button"
                className={`w-9 h-9 rounded-xl flex items-center justify-center text-xs sm:text-[13px] font-black border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#0057FF] text-white border-[#0057FF] shadow-xs'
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