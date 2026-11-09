export type OrderStatus = 'جديد' | 'قيد التجهيز' | 'جاهز للتسليم' | 'مكتمل' | 'ملغي';
export type DeliveryType = 'توصيل للعميل' | 'استلام من المتجر' | 'توصيل للورشة';

export interface Order {
  id: string;
  reference: string;
  referenceColor?: 'blue' | 'slate' | 'red';
  customerName: string;
  customerAddress: string;
  productsCount: string;
  deliveryType: DeliveryType;
  paymentStatus: string;
  paymentType?: 'paid' | 'cod' | 'settled';
  totalAmount: number;
  date: string;
  time: string;
  status: OrderStatus;
}