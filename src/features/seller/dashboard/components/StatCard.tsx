import React from 'react';

interface StatCardProps {
  title: string;
  value: string | number;
  unit: string;
  trend?: string;
  bg: string;
  iconBg: string;
  trendColor?: string;
  icon: React.ReactNode;
}

export const StatCard = ({ title, value, unit, trend, bg, iconBg, trendColor, icon }: StatCardProps) => (
  <div className={`${bg} rounded-2xl p-4 flex flex-col justify-between border border-slate-100/50 shadow-sm relative max-w-40  h-[220px]`}>
    <div className="flex justify-between items-start mb-2">
      <div className="flex-1 text-center">
         {/* أيقونة في الأعلى */}
         <div className="flex justify-center mb-3">
             {icon}
         </div>
         <h3 className="text-[12px] font-black text-slate-700">{title}</h3>
      </div>
    </div>
    
    <div className="text-center">
      <div className="flex items-baseline justify-center gap-1 mb-3">
        <span className="text-[22px] font-black text-[#0F172A]">{value}</span>
      </div>
      <div className="text-[11px] font-bold text-slate-500 mb-3">{unit}</div>
      
      {trend && (
        <div className={`inline-flex items-center justify-center gap-1 px-3 py-1 rounded-full text-[11px] font-black ${trendColor} mx-auto`}>
          ↑ {trend}
        </div>
      )}
    </div>
  </div>
);