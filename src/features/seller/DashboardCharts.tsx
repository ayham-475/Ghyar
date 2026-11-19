'use client';

import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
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
  <div className="w-full h-[220px] sm:h-[255px]" dir="ltr">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart
        data={salesData}
        margin={{ top: 16, right: 12, left: -12, bottom: 4 }}
      >
        <defs>
          <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0057FF" stopOpacity={0.12} />
            <stop offset="95%" stopColor="#0057FF" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
        <XAxis
          dataKey="date"
          axisLine={false}
          tickLine={false}
          tick={{ fontSize: 11, fill: '#64748B', fontWeight: 700 }}
          dy={8}
        />
        <YAxis
          axisLine={false}
          tickLine={false}
          width={44}
          tick={{ fontSize: 11, fill: '#64748B', fontWeight: 700 }}
          tickFormatter={(value) => `${value / 1000}k`}
        />
        <Tooltip
          cursor={{ stroke: '#94A3B8', strokeWidth: 1, strokeDasharray: '4 4' }}
          contentStyle={{
            borderRadius: '12px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.12)',
            fontWeight: 800,
            fontSize: '12px',
            textAlign: 'right',
          }}
          formatter={(value) => [
            `${Number(value ?? 0).toLocaleString()} ريال`,
            'المبيعات',
          ]}
          labelFormatter={(label) => `التاريخ: ${label}`}
        />
        <Line
          type="monotone"
          dataKey="sales"
          stroke="#0057FF"
          strokeWidth={3}
          dot={{ r: 3.5, strokeWidth: 2, fill: '#FFFFFF', stroke: '#0057FF' }}
          activeDot={{
            r: 6,
            fill: '#0057FF',
            stroke: '#FFFFFF',
            strokeWidth: 2,
          }}
        />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

// 2. المخطط الدائري لحالة الطلبات (Donut Chart)
export const OrderStatusPieChart = () => (
  <div className="w-full h-[185px] sm:h-[200px]">
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie
          data={orderStatusData}
          cx="50%"
          cy="50%"
          innerRadius={58}
          outerRadius={78}
          paddingAngle={3}
          dataKey="value"
          stroke="none"
        >
          {orderStatusData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            borderRadius: '12px',
            border: '1px solid #E2E8F0',
            boxShadow: '0 8px 20px -4px rgba(15, 23, 42, 0.12)',
            fontWeight: 800,
            fontSize: '12px',
            textAlign: 'right',
          }}
          formatter={(value, name) => [`${value} طلب`, String(name)]}
        />
        {/* نص المركز */}
        <text
          x="50%"
          y="46%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-[#0F172A] font-black text-xl sm:text-2xl"
        >
          245
        </text>
        <text
          x="50%"
          y="59%"
          textAnchor="middle"
          dominantBaseline="middle"
          className="fill-slate-500 font-bold text-[11px] sm:text-xs"
        >
          طلب
        </text>
      </PieChart>
    </ResponsiveContainer>
  </div>
);