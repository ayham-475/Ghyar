'use client';

import React, { useState } from 'react';
import { QuoteRequest } from '../../../features/Pricing_Requests/types';
import { QuoteRequestsSidebar } from '../../../features/Pricing_Requests/components/QuoteRequestsSidebar';
import { QuoteRequestDetails } from '../../../features/Pricing_Requests/components/QuoteRequestDetails';
import { CreateQuoteModal } from '../../../features/Pricing_Requests/components/CreateQuoteModal';

// بيانات وهمية للطلبات (محاكاة الصورة)
const QUOTES_MOCK: QuoteRequest[] = [
  {
    id: '#REQ-1025',
    customerName: 'م. عبد الله ***',
    region: 'صنعاء - السبعين',
    vehicleMakeModelYear: 'Hyundai Elantra - 2021',
    engine: '2.0L MPI',
    vinNumber: 'HDH4AEOLU00****',
    requestedPartName: 'صدام أمامي (كامل)',
    partCondition: 'أصلي وكالة / أو تجاري درجة أولى',
    customerNotes: 'أرجو التأكد من وجود فتحات لحساسات الركن في الصدام.',
    timeAgo: 'منذ 15 دقيقة',
    status: 'عاجل (جديد)',
    timeLeft: 'ينتهي الطلب خلال 12 ساعة',
    images: { carRegistration: '', brokenPart: '' }
  },
  {
    id: '#REQ-1025',
    customerName: 'م.  سامي اليعري ***',
    region: 'صنعاء - السبعين',
    vehicleMakeModelYear: 'Hyundai Elantra - 2021',
    engine: '2.0L MPI',
    vinNumber: 'HDH4AEOLU20****',
    requestedPartName:  'زيت فرامل ',
    partCondition: 'أصلي وكالة / أو تجاري درجة أولى',
    customerNotes: 'أرجو التأكد من وجود فتحات لحساسات الركن في الصدام.',
    timeAgo: 'منذ 15 دقيقة',
    status: 'عاجل (جديد)',
    timeLeft: 'ينتهي الطلب خلال 12 ساعة',
    images: { carRegistration: '', brokenPart: '' }
  },
  {
    id: '#REQ-1025',
    customerName: ' مازن طلان.   ***',
    region: 'صنعاء - السبعين',
    vehicleMakeModelYear: 'Hyundai Elantra - 2021',
    engine: '2.0L MPI',
    vinNumber: 'HDH4AEOLU10****',
    requestedPartName: 'فحمات عجلة',
    partCondition: 'أصلي وكالة / أو تجاري درجة أولى',
    customerNotes: 'أرجو التأكد من وجود فتحات لحساسات الركن في الصدام.',
    timeAgo: 'منذ 15 دقيقة',
    status: 'عاجل (جديد)',
    timeLeft: 'ينتهي الطلب خلال 12 ساعة',
    images: { carRegistration: '', brokenPart: '' }
  },
  {
    id: '#REQ-1024',
    customerName: 'أحمد صالح',
    region: 'صنعاء - حدة',
    vehicleMakeModelYear: 'KIA Optima 2019',
    engine: '2.4L GDI',
    vinNumber: 'KNAFH4AEXK0****',
    requestedPartName: 'مقصات أمامية يمين ويسار',
    partCondition: 'أصلي وكالة',
    customerNotes: 'أحتاجها بأسرع وقت',
    timeAgo: 'منذ 45 دقيقة',
    status: 'جديد',
    timeLeft: 'ينتهي الطلب خلال 23 ساعة',
    images: { carRegistration: '', brokenPart: '' }
  },
  // يمكن إضافة المزيد من الطلبات هنا لتفعيل السكرول...
];

export default function QuotesPage() {
  const [selectedRequestId, setSelectedRequestId] = useState<string>('#REQ-1025');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // إيجاد الطلب المحدد لتمريره لمكون التفاصيل
  const selectedRequest = QUOTES_MOCK.find(req => req.id === selectedRequestId) || null;

  return (
    <div className="max-w-[1400px] mx-auto pb-6 space-y-4" dir="rtl">
      
      {/* الترويسة الرئيسية */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-slate-200/90 shadow-sm">
        <h1 className="text-[20px] font-black text-[#0F172A]">طلبات التسعير المخصصة</h1>
        <div className="relative w-[300px]">
          <input
            type="text"
            placeholder="البحث برقم الشاصي، العميل..."
            className="w-full h-10 pr-4 pl-10 rounded-xl border border-slate-200 bg-[#F8FAFC] focus:bg-white focus:border-[#0057FF] outline-none text-[12.5px] font-bold text-slate-700 transition-all"
          />
          <svg className="w-4 h-4 text-slate-400 absolute left-3 top-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
      </div>

      {/* الهيكل الرئيسي (جانبين) */}
      <div className="flex flex-col md:flex-row gap-4 h-[calc(100vh-160px)]">
        
      
        
        {/* القائمة الجانبية (اليمين) */}
        <QuoteRequestsSidebar 
          requests={QUOTES_MOCK} 
          selectedRequestId={selectedRequestId}
          onSelectRequest={setSelectedRequestId}
        />
          {/* التفاصيل (اليسار) */}
        <QuoteRequestDetails 
          request={selectedRequest} 
          onOpenPricingModal={() => setIsModalOpen(true)} 
        />

      </div>

      {/* النافذة المنبثقة للتسعير */}
      {selectedRequest && (
        <CreateQuoteModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          request={selectedRequest}
        />
      )}

    </div>
  );
}