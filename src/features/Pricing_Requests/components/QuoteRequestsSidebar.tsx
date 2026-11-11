'use client';

import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { QuoteRequest } from '../types';

interface QuoteRequestsSidebarProps {
  requests: QuoteRequest[];
  selectedRequestId: string | null;
  onSelectRequest: (id: string) => void;
}

export const QuoteRequestsSidebar = ({
  requests,
  selectedRequestId,
  onSelectRequest,
}: QuoteRequestsSidebarProps) => {
  return (
    <div className="w-full md:w-[320px] lg:w-[350px] shrink-0 flex flex-col h-[calc(100vh-140px)] border-l border-slate-200" dir="rtl">
      
      {/* التبويبات */}
      <div className="flex p-4 gap-2 border-b border-slate-100">
        <button className="flex-1 bg-[#0057FF] text-white py-1.5 rounded-lg text-[13px] font-black shadow-sm">
          جديد (12)
        </button>
        <button className="flex-1 bg-white border border-slate-200 text-slate-600 py-1.5 rounded-lg text-[13px] font-black hover:bg-slate-50 transition-colors">
          تم التسعير
        </button>
        <button className="flex-1 bg-white border border-slate-200 text-slate-600 py-1.5 rounded-lg text-[13px] font-black hover:bg-slate-50 transition-colors">
          مكتمل
        </button>
      </div>

      {/* قائمة الطلبات */}
      <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-3">
        {requests.map((req) => {
          const isSelected = selectedRequestId === req.id;
          const isUrgent = req.status === 'عاجل (جديد)';
          
          return (
            <div
              key={req.id}
              onClick={() => onSelectRequest(req.id)}
              className={`relative p-4 rounded-xl border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#0057FF] bg-blue-50/20 shadow-sm'
                  : 'border-slate-200 bg-white hover:border-blue-300'
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-black ${
                  isUrgent ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'
                }`}>
                  {req.status}
                </span>
                <span className="text-[11px] font-bold text-slate-400">{req.timeAgo}</span>
              </div>
              
              <h3 className={`text-[14px] font-black mb-1 ${isSelected ? 'text-[#0F172A]' : 'text-slate-700'}`}>
                {req.requestedPartName}
              </h3>
              <p className="text-[11px] font-bold text-slate-500" dir="ltr">
                {req.vehicleMakeModelYear}
              </p>
              
              {isSelected && (
                <div className="absolute top-1/2 left-3 -translate-y-1/2 w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center">
                  <ChevronLeft className="w-4 h-4 text-[#0057FF]" strokeWidth={3} />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};