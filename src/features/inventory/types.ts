export type InventoryTabType = 'all' | 'movements' | 'alerts';

export type StockStatus = 'متوفر (جيد)' | 'منخفض' | 'نافد تماماً';

export type AlertLevel = 'منخفض' | 'نافد (حرج)';

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  warehouse: string;
  availableQty: number;
  minQty: number;
  unitPrice: number;
  status: StockStatus;
  location: string;
}

export interface InventorySummaryStats {
  totalItems: number;
  optimalItems: number;
  lowStockItems: number;
  outOfStockItems: number;
}

// أنواع بيانات حركات المخزون
export type MovementType = 'إضافة (توريد)' | 'صرف (مبيعات)';

export interface InventoryMovement {
  id: string;
  warehouse: string;
  type: MovementType;
  itemName: string;
  itemSku: string;
  qtyChange: number; // رقم موجب للإضافة، وسالب للصرف
  balanceAfter: number;
  reference: string;
  date: string;
}