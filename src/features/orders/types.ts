// types.ts
export type OrderStatus = 'جديد' | 'قيد التجهيز' | 'جاهز للتسليم' | 'مكتمل' | 'ملغي';
export type DeliveryType = 'توصيل للعميل' | 'استلام من المتجر' | 'توصيل للورشة';

export interface OrderStats {
  total: number;
  new: number;
  processing: number;
  ready: number;
  completed: number;
}
export interface Order {
  // المعرفات الأساسية
  id: number;
  order_code: string;              // بديل لـ parentOrderId/subOrderId
  user_id: number;
  store_id: string;                    // معرف المتجر (بديل لـ storeId)
  quote_id: number;                // المعرف المرجعي (بديل لـ reference)

  // التفاصيل المالية (الأسعار بالريال اليمني)
  total_amount_yer: number;        // إجمالي قيمة المنتجات (بديل لـ subTotalAmount)
  delivery_fee_yer: number;        // رسوم التوصيل
  net_amount_yer: number;          // الإجمالي النهائي بعد التوصيل 
  commission_amount: number;       // عمولة المنصة (بديل لـ platformCommission)

  // اللوجستيات والعنوان
  fulfillment_type: 'delivery' | 'pickup' | string; // نوع الاستلام (بديل لـ deliveryType)
  delivery_address: string;        // عنوان العميل (بديل لـ customerAddress)
  delivery_latitude: number;       // خطوط العرض (للموقع على الخريطة)
  delivery_longitude: number;      // خطوط الطول
  
  // الدفع
  payment_method: 'bank_transfer' | 'cod' | string; // طريقة الدفع
  payment_status: 'paid' | 'unpaid' | 'pending' | string; // حالة الدفع

  // حالة الطلب
  order_status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled' | string; // بديل لـ status
  cancellation_reason: string | null; // سبب الإلغاء إن وجد

  // التواريخ (بديل لـ date و time)
  created_at: string; // صيغة ISO 8601 مثل: "2026-11-09T11:10:00+03:00"
  updated_at: string;
}