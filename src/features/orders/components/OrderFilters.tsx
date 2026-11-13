'use client';

import React from 'react';
import { ChevronDown, Filter } from 'lucide-react';

export const OrderFilters = () => {
  const OrderData=[
    {lable:"حالة الطلب:", options:['الكل', 'جديد', 'قيد التجهيز', 'مكتمل']},
   { label:"التاريخ:",options:['هذا الشهر', 'الشهر الماضي']},
   {label:"الاستلام:",options:['توصيل واستلام', 'استلام من المتجر'] },
   {label:"الدفع:",options:['جميع الحالات', 'مدفوع', 'عند الاستلام']},
  ]
  // سيتم ربط هذه الفلاتر بـ URL Search Params لاحقاً باستخدام useRouter
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
      <div className="flex flex-wrap items-center gap-4 flex-1">
       {OrderData.map((order)=>(
        <FilterSelect label={order.label} options={order.options} />

       ))} 


        
      </div>

      <div className="flex items-center gap-2 border-r border-slate-200 pr-4">
        <span className="text-xs font-bold text-slate-500">ترتيب:</span>
        <button className="flex items-center gap-2 px-3 py-1.5 bg-blue-50 text-blue-600 border border-blue-200 rounded-lg text-xs font-bold hover:bg-blue-100 transition-colors">
          <Filter className="w-3.5 h-3.5" />
          الأقرب للزمن
        </button>
      </div>
    </div>
  );
};

// مكون مساعد داخل نفس الملف
const FilterSelect = ({ label, options }: { label: string, options: string[] }) => (
  <div className="flex items-center gap-2">
    <span className="text-xs font-bold text-slate-500">{label}</span>
    <div className="relative">
      <select className="appearance-none bg-slate-50 border border-slate-200 rounded-lg pl-8 pr-3 py-1.5 text-xs font-bold text-slate-700 outline-none focus:border-blue-500 min-w-[100px]">
        {options.map((opt, i) => <option key={i}>{opt}</option>)}
      </select>
      <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-2 pointer-events-none" />
    </div>
  </div>
);