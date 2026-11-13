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
  // معمارية التجزئة (Parent-Child)
  subOrderId: string;        // مثال: SUB-1026-A (الرقم الخاص بالتاجر)
  parentOrderId: string;     // مثال: ORD-1026 (الرقم المرجعي الشامل للعميل)
  
  reference: string;         // مثال: Quote #Q-884
  referenceColor?: 'blue' | 'slate' | 'red';
  
  customerName: string;
  customerAddress: string;
  productsCount: string;
  
  // اللوجستيات
  deliveryType: DeliveryType;
  shippingProvider?: string; // مثال: سمسا، أرامكس (تظهر عند التجهيز)
  
  // الدفع
  paymentStatus: string;
  paymentType?: 'paid' | 'cod' | 'settled';
  
  // الشفافية المالية (القيود المحاسبية)
  subTotalAmount: number;    // قيمة بضاعة التاجر فقط (بدون بضاعة المتاجر الأخرى)
  platformCommission: number;// عمولة المنصة
  netPayout: number;         // الصافي الفعلي لمحفظة التاجر
  
  // حماية التاجر
  isFitmentVerified: boolean;// هل تم مطابقته برقم الهيكل (VIN) لضمان عدم الإرجاع؟
  
  date: string;
  time: string;
  status: OrderStatus;
}