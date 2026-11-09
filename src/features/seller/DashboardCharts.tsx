'use client';

import React from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell 
} from 'recharts';

const salesData = [
  { date: '1/5', sales: 200000 },
  { date: '5/5', sales: 300000 },
  { date: '10/5', sales: 250000 },
  { date: '15/5', sales: 450000 },
  { date: '20/5', sales: 650000 },
  { date: '25/5', sales: 500000 },
  { date: '31/5', sales: 600000 },
];

const orderStatusData = [
  { name: 'جديدة', value: 45, color: '#3B82F6' },
  { name: 'قيد التجهيز', value: 62, color: '#F97316' },
  { name: 'جاهزة للتسليم', value: 48, color: '#10B981' },
  { name: 'مكتملة', value: 90, color: '#0F172A' },
];

// 1. الرسم البياني الخطي للمبيعات
export const SalesLineChart = () => (
  <ResponsiveContainer width="100%" height={260}>
    <LineChart data={salesData} margin={{ top: 20, right: 0, left: -20, bottom: 0 }} dir="ltr">
      <defs>
        <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#0057FF" stopOpacity={0.1}/>
          <stop offset="95%" stopColor="#0057FF" stopOpacity={0}/>
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
      <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#64748B', fontWeight: 'bold' }} dy={10} />
      <YAxis 
        axisLine={false} 
        tickLine={false} 
        tick={{ fontSize: 12, fill: '#64748B', fontWeight: 'bold' }}
        tickFormatter={(value) => `${value / 1000}k`}
      />
      <Tooltip 
        cursor={{ stroke: '#94A3B8', strokeWidth: 1, strokeDasharray: '4 4' }}
        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)', fontWeight: 'bold', textAlign: 'right' }}
        formatter={(value: number) => [`${value.toLocaleString()} ريال`, 'المبيعات']}
        labelFormatter={(label) => `التاريخ: ${label}`}
      />
      <Line 
        type="monotone" 
        dataKey="sales" 
        stroke="#0057FF" 
        strokeWidth={3}
        dot={{ r: 4, strokeWidth: 2, fill: '#FFFFFF', stroke: '#0057FF' }}
        activeDot={{ r: 6, fill: '#0057FF', stroke: '#FFFFFF', strokeWidth: 2 }}
      />
    </LineChart>
  </ResponsiveContainer>
);

// 2. المخطط الدائري لحالة الطلبات (Donut Chart)
export const OrderStatusPieChart = () => (
  <ResponsiveContainer width="100%" height={200}>
    <PieChart>
      <Pie
        data={orderStatusData}
        cx="50%"
        cy="50%"
        innerRadius={65}
        outerRadius={85}
        paddingAngle={3}
        dataKey="value"
        stroke="none"
      >
        {orderStatusData.map((entry, index) => (
          <Cell key={`cell-${index}`} fill={entry.color} />
        ))}
      </Pie>
      {/* نص المركز */}
      <text x="50%" y="45%" textAnchor="middle" dominantBaseline="middle" className="fill-[#0F172A] font-black text-2xl">
        245
      </text>
      <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 font-bold text-xs">
        طلب
      </text>
    </PieChart>
  </ResponsiveContainer>
);