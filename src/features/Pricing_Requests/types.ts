export interface QuoteRequest {
  id: string; // مثل REQ-1025#
  customerName: string;
  region: string;
  vehicleMakeModelYear: string; // مثل Hyundai Elantra - 2021
  engine: string;
  vinNumber: string;
  requestedPartName: string;
  partCondition: string; // أصلي وكالة / أو تجاري درجة أولى
  customerNotes: string;
  timeAgo: string; // منذ 15 دقيقة
  status: 'عاجل (جديد)' | 'جديد' | 'تم التسعير' | 'مكتمل';
  timeLeft: string; // ينتهي الطلب خلال 12 ساعة
  images: { carRegistration: string; brokenPart: string };
}