import React from 'react';
import { ArrowLeft } from 'lucide-react';

const ORDERS = [
  { id: '#1026', customer: 'محمد علي', amount: '275,000 ريال', status: 'جديد', statusColor: 'text-blue-600', dot: 'bg-blue-600', time: '10:45 ص' },
  { id: '#1025', customer: 'أحمد صالح', amount: '320,000 ريال', status: 'قيد التجهيز', statusColor: 'text-orange-500', dot: 'bg-orange-500', time: '09:30 ص' },
  { id: '#1024', customer: 'خالد محمد', amount: '180,000 ريال', status: 'مكتمل', statusColor: 'text-emerald-500', dot: 'bg-emerald-500', time: '08:20 ص' },
  { id: '#1023', customer: 'علي حسن', amount: '210,000 ريال', status: 'جاهز للتسليم', statusColor: 'text-purple-600', dot: 'bg-purple-600', time: '07:15 ص' },
];

export const RecentOrders = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm h-[340px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[15px] font-black text-[#0F172A]">أحدث الطلبات</h3>
        <button className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-1">عرض الكل <ArrowLeft className="w-3 h-3"/></button>
      </div>
      
      <div className="flex-1 overflow-x-auto">
        <table className="w-full text-right text-[11px]">
          <thead className="text-slate-400 font-bold border-b border-slate-50">
            <tr>
              <th className="pb-3 px-2 font-bold"># الطلب</th>
              <th className="pb-3 px-2 font-bold">العميل</th>
              <th className="pb-3 px-2 font-bold">المبلغ</th>
              <th className="pb-3 px-2 font-bold">الحالة</th>
              <th className="pb-3 px-2 font-bold">التاريخ</th>
            </tr>
          </thead>
          <tbody className="font-black text-slate-700">
            {ORDERS.map((order, idx) => (
              <tr key={idx} className="border-b border-slate-50/50 hover:bg-slate-50/50">
                <td className="py-3 px-2 text-[#0F172A] flex items-center gap-1.5">
                  <span className={`w-1.5 h-1.5 rounded-full ${order.dot}`}></span>
                  {order.id}
                </td>
                <td className="py-3 px-2">{order.customer}</td>
                <td className="py-3 px-2">{order.amount}</td>
                <td className={`py-3 px-2 ${order.statusColor}`}>{order.status}</td>
                <td className="py-3 px-2 text-slate-400">{order.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};