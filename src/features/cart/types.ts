export type CartType = 'standard' | 'express_checkout';
export type CartItemSource = 'direct_inventory' | 'rfq_quote_item';
export type BuyerMode = 'b2c' | 'b2b';

export type QualityGrade =
  | 'OES_Genuine'
  | 'OEM'
  | 'Premium_Aftermarket'
  | 'Standard_Aftermarket';

export type PartCondition = 'new' | 'used_salvage' | 'remanufactured';

export interface FitmentVehicleInfo {
  vehicleConfigId: string;
  carName: string; // مثال: تويوتا كورولا 2021
  engine: string; // مثال: 1.8L 4-Cylinder
  positionCriteria?: string; // مثال: محور أمامي (Front)
  isFitmentVerified: boolean;
}

export interface CartItemUI {
  id: string;
  storeId: string;
  imageUrl?: string;
 
  sourceType: CartItemSource;
  rfqCode?: string; // يظهر عند sourceType === 'rfq_quote_item'
  nameAr: string;
  oemNumber: string;
  sku: string;
  manufacturerName: string;
  qualityGrade: QualityGrade;
  partCondition: PartCondition;
  warrantyDays: number;
  imageEmoji: string; // يمكن استبداله لاحقاً بـ imageUrl حقيقي
  vehicle: FitmentVehicleInfo;
  quantity: number;
  requiredQtyPerVehicle?: number; // من part_compatibilities
  maxAvailableQty: number;
  addedUnitPriceYer: number; // السعر لحظة الإضافة
  currentUnitPriceYer: number; // السعر الحالي للأفراد B2C
  b2bUnitPriceYer?: number; // سعر الورش B2B
  isSelected: boolean;
  isSavedForLater: boolean;
}

export interface StoreGroupInfo {
  storeId: string;
  storeName: string;
  city: string;
  trustScore: number;
  isVerified: boolean;
  preparationHours: number;
  returnPolicyDays: number;
  shippingFeeYer: number;
  freeShippingThresholdYer: number;
}