export type OrderStatus = 'جديد' | 'قيد التجهيز' | 'جاهز للتسليم' | 'مكتمل' | 'ملغي';
export type DeliveryType = 'توصيل للعميل' | 'استلام من المتجر' | 'توصيل للورشة';

export interface Order {
  id: string; // مثل #1026
  reference: string; // مثل Quote #Q-884
  referenceColor?: string; // اختياري لتلوين المراجع الملغية
  customerName: string;
  customerAddress: string;
  productsCount: string;
  deliveryType: DeliveryType;
  paymentStatus: string; // مثل "مدفوع (جوالي ✓)"
  paymentColor?: string; // لتلوين "الدفع عند الاستلام"
  totalAmount: number; // رقم للحساب وليس نص
  date: string; // YYYY-MM-DD
  time: string;
}

export interface OrderStats {
  total: number;
  new: number;
  processing: number;
  ready: number;
  completed: number;
}