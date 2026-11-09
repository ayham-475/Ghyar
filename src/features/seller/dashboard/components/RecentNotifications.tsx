import React from 'react';
import { ArrowLeft, CheckCircle2, ShoppingCart, CreditCard, RotateCcw } from 'lucide-react';

export const RecentNotifications = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm h-[340px] flex flex-col">
      <div className="flex justify-between items-center mb-5">
        <h3 className="text-[15px] font-black text-[#0F172A]">أحدث الإشعارات</h3>
        <button className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-1">عرض الكل <ArrowLeft className="w-3 h-3"/></button>
      </div>
      
      <div className="flex-1 overflow-y-auto pr-2 space-y-5 custom-scrollbar">
        {/* إشعار 1 */}
        <div className="flex items-start gap-3 relative pl-4">
          <div className="absolute right-[-6px] top-2 w-1.5 h-1.5 rounded-full bg-red-500"></div>
          <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0 z-10 mr-3">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="pt-0.5">
            <p className="text-[12px] font-black text-slate-800 leading-tight mb-1">تم قبول عرضك على طلب رقم #1025</p>
            <p className="text-[10px] font-bold text-slate-400">منذ 5 دقائق</p>
          </div>
        </div>
        
        {/* إشعار 2 */}
        <div className="flex items-start gap-3 relative pl-4">
          <div className="absolute right-[-6px] top-2 w-1.5 h-1.5 rounded-full bg-purple-500"></div>
          <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0 z-10 mr-3">
            <ShoppingCart className="w-4 h-4 text-orange-600" />
          </div>
          <div className="pt-0.5">
            <p className="text-[12px] font-black text-slate-800 leading-tight mb-1">طلب جديد رقم #1026</p>
            <p className="text-[10px] font-bold text-slate-400">منذ 12 دقيقة</p>
          </div>
        </div>

        {/* إشعار 3 */}
        <div className="flex items-start gap-3 relative pl-4">
          <div className="absolute right-[-6px] top-2 w-1.5 h-1.5 rounded-full bg-slate-300"></div>
          <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0 z-10 mr-3">
            <CreditCard className="w-4 h-4 text-blue-600" />
          </div>
          <div className="pt-0.5">
            <p className="text-[12px] font-black text-slate-800 leading-tight mb-1">تم إتمام عملية الدفع للطلب #1024</p>
            <p className="text-[10px] font-bold text-slate-400">منذ 30 دقيقة</p>
          </div>
        </div>

        {/* إشعار 4 */}
        <div className="flex items-start gap-3 relative pl-4">
          <div className="w-8 h-8 rounded-full bg-orange-50 flex items-center justify-center shrink-0 z-10 mr-3">
            <RotateCcw className="w-4 h-4 text-orange-500" />
          </div>
          <div className="pt-0.5">
            <p className="text-[12px] font-black text-slate-800 leading-tight mb-1">طلب إرجاع جديد رقم #R-007</p>
            <p className="text-[10px] font-bold text-slate-400">منذ ساعة</p>
          </div>
        </div>
      </div>
    </div>
  );
};