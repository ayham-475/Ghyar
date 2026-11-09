import React from 'react';

interface OrderStatCardProps {
  title: string;
  value: number;
  unit: string;
  percentage?: string;
  subtext?: string;
  subBadge?: { label: string; bg: string; text: string };
  isActive?: boolean;
  borderColor: string;
  dotColor: string;
}

export const OrderStatCard = ({ 
  title, value, unit, percentage, subtext, subBadge, isActive, borderColor, dotColor 
}: OrderStatCardProps) => (
  <div className={`p-4 rounded-xl border-2 flex flex-col justify-between relative cursor-pointer transition-all ${
    isActive ? `bg-white ${borderColor} shadow-sm` : 'bg-white border-slate-100 hover:border-slate-200'
  }`}>
    {isActive && percentage && (
      <div className="absolute left-4 top-4 text-[11px] font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
        {percentage}
      </div>
    )}
    <div className="flex items-center gap-2 mb-3">
      <span className={`w-2.5 h-2.5 rounded-full ${dotColor}`}></span>
      <h3 className={`text-[13px] font-bold ${isActive ? 'text-blue-600' : 'text-slate-600'}`}>{title}</h3>
    </div>
    <div className="flex items-baseline gap-1 mb-2">
      <span className="text-2xl font-black text-[#0F172A]">{value}</span>
      <span className="text-xs font-bold text-slate-500">{unit}</span>
    </div>
    <div className="flex items-center gap-2 text-[11px] font-bold">
      {subtext && (
        <span className={isActive ? 'text-blue-600' : 'text-slate-500'}>{subtext}</span>
      )}
      {subBadge && (
        <span className={`px-2 py-0.5 rounded ${subBadge.bg} ${subBadge.text}`}>
          {subBadge.label}
        </span>
      )}
    </div>
  </div>
);