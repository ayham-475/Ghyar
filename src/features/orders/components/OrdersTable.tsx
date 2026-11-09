import React from 'react';
import { Order, OrderStatus } from '../types';

interface OrdersTableProps {
  orders: Order[];
}

// ألوان دلالية لحالة الطلب
const STATUS_COLORS: Record<OrderStatus, string> = {
  'جديد': 'text-blue-600 bg-blue-50',
  'قيد التجهيز': 'text-orange-600 bg-orange-50',
  'جاهز للتسليم': 'text-purple-600 bg-purple-50',
  'مكتمل': 'text-emerald-600 bg-emerald-50',
  'ملغي': 'text-red-600 bg-red-50',
};

export const OrdersTable = ({ orders }: OrdersTableProps) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
      <div className="overflow-x-auto">
        <table className="w-full text-right">
          <thead className="bg-slate-50/50 border-b border-slate-200">
            <tr>
              <th className="py-4 px-4 text-xs font-black text-slate-600">رقم الطلب</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600">العميل والعنوان</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600 text-center">المنتجات</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600">الاستلام والدفع</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600">الإجمالي (ريال)</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600">التاريخ والوقت</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600 text-center">الحالة</th>
              <th className="py-4 px-4 text-xs font-black text-slate-600 text-center">الإجراء</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-slate-50/50 transition-colors">
                
                <td className="py-4 px-4 align-top">
                  <p className="text-sm font-black text-[#0F172A]">{order.id}</p>
                  <p className={`text-[11px] font-bold mt-1 ${order.referenceColor || 'text-blue-600'}`}>{order.reference}</p>
                </td>
                
                <td className="py-4 px-4 align-top">
                  <p className="text-[13px] font-black text-[#0F172A]">{order.customerName}</p>
                  <p className="text-[11px] font-bold text-slate-500 mt-1">{order.customerAddress}</p>
                </td>
                
                <td className="py-4 px-4 align-top text-center">
                  <span className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-[11px] font-bold">
                    {order.productsCount}
                  </span>
                </td>
                
                <td className="py-4 px-4 align-top">
                  <p className="text-[12px] font-black text-[#0F172A]">{order.deliveryType}</p>
                  <p className={`text-[11px] font-bold mt-1 ${order.paymentColor || 'text-emerald-600'}`}>{order.paymentStatus}</p>
                </td>
                
                <td className="py-4 px-4 align-top">
                  <p className="text-[13px] font-black text-[#0F172A]">{order.totalAmount.toLocaleString()} ريال</p>
                </td>
                
                <td className="py-4 px-4 align-top">
                  <p className="text-[12px] font-bold text-[#0F172A]">{order.date}</p>
                  <p className="text-[11px] font-bold text-slate-500 mt-1">{order.time}</p>
                </td>
                
                <td className="py-4 px-4 align-top text-center">
                  <span className={`inline-block px-3 py-1 rounded text-[11px] font-black ${STATUS_COLORS[order.status as OrderStatus]}`}>
                    {order.status}
                  </span>
                </td>
                
                <td className="py-4 px-4 align-top text-center">
                  <button className="px-4 py-1.5 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
                    تفاصيل
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      {/* الترقيم (Pagination) */}
      <div className="border-t border-slate-200 p-4 flex items-center justify-between bg-white">
        <p className="text-xs font-bold text-slate-500">
          عرض 1 إلى {orders.length} من أصل 245 طلب مسجل
        </p>
        <div className="flex gap-1.5" dir="ltr">
          {[1, 2, 3, 4].map((page) => (
            <button 
              key={page}
              className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold border transition-colors ${
                page === 1 ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {page}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};