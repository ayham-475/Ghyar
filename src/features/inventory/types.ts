// src/features/inventory/types.ts

export type InventoryTabType = 'all' | 'movements' | 'alerts';
export type StockStatus = 'متوفر (جيد)' | 'منخفض' | 'نافد تماماً';
export type VelocityType = 'fast' | 'normal' | 'slow';
export type UserRole = 'owner' | 'staff';

export interface InventorySummaryStats {
  totalItems: number;
  optimalItems: number;
  lowStockItems: number;
  outOfStockItems: number;
}

export interface InventoryItem {
  id: string;
  masterPartId: string;     // ربط بالكتالوج الموحد master_part_id
  name: string;
  sku: string;              // merchant_sku الباركود الداخلي
  oemNumber: string;        // رقم الوكالة الأصلي
  category: string;
  warehouse: string;        // warehouse_name
  zone: string;             // zone_or_aisle الممر
  location: string;         // shelf_code رمز الرف (مثل B-ING-70)
  availableQty: number;     // available_qty الكمية الفعالة للبيع
  reservedQty: number;      // reserved_qty الكمية المحجوزة للطلبات الجارية
  minQty: number;           // low_stock_alert حد التنبيه الأدنى
  costPrice: number;        // cost_price_yer سعر التكلفة السري (للمالك فقط)
  unitPrice: number;        // selling_price_yer سعر البيع بالريال اليمني
  status: StockStatus;
  velocity: VelocityType;   // مؤشر سرعة دوران المخزون (نار / ساعة رملية)
}

export interface InventoryMovement {
  id: string;
  warehouse: string;
  type: 'إضافة (توريد)' | 'صرف (مبيعات)' | 'تسوية جرد' | 'مرتجع عميل';
  itemName: string;
  itemSku: string;
  qtyChange: number;        // qty_changed
  balanceAfter: number;     // balance_after الرصيد بعد الحركة
  reference: string;
  referenceType: 'order' | 'po' | 'adjustment'; // reference_type
  referenceId: string;      // reference_id للربط البرمجي بالفاتورة
  staffName: string;        // staff_user_id اسم الموظف المنفذ للمساءلة القانونية
  staffRole: string;
  notes?: string;           // notes سبب التسوية أو الملاحظات
  date: string;
  time: string;
}