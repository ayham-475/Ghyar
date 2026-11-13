export type PartCondition = 'original' | 'oem' | 'aftermarket';

export interface CartItem {
  id: string;
  partNumber: string; // OEM أو رقم القطعة
  name: string;
  brand: string;
  condition: PartCondition;
  compatibleVehicle: string;
  price: number;
  quantity: number;
  maxStock: number;
  imageUrl?: string;
}

export interface StoreCart {
  storeId: string;
  storeName: string;
  storeLocation: string; // مثلاً: صنعاء - شارع تعز
  isVerified: boolean;
  estimatedDelivery: string;
  shippingFee: number;
  items: CartItem[];
}