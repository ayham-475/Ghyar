export type VehicleInputSource = 'garage' | 'manual';

export type RequestedPartCondition =
  | 'new_original'
  | 'new_aftermarket'
  | 'used_salvage'
  | 'any';

export type RfqUrgencyLevel = 'normal' | 'urgent';

export interface RfqPartDraftItem {
  id: string;
  partName: string;
  partNumber: string;
  quantity: number;
  notes: string;
}

export interface RfqUploadedPhoto {
  id: string;
  name: string;
  previewUrl: string;
}

export interface SavedVehicleOption {
  id: string;
  title: string;
  vin: string;
  label: string;
}

export const CUSTOMER_SAVED_VEHICLES: SavedVehicleOption[] = [
  {
    id: 'cv-1',
    title: 'تويوتا كورولا 2018 — 1.6L (1ZR-FE)',
    vin: 'JTDBR32E880194821',
    label: 'سيارتي الأساسية',
  },
  {
    id: 'cv-2',
    title: 'نيسان صني 2017 — 1.5L (HR15DE)',
    vin: 'MDHBN7AD1H0419205',
    label: 'سيارة العائلة',
  },
];

export const WORKSHOP_SAVED_VEHICLES: SavedVehicleOption[] = [
  {
    id: 'wv-1',
    title: 'تويوتا هايلوكس 2021 — 2.7L دبل',
    vin: 'MROEX8CD4N0128841',
    label: 'رافعة 1 — صيانة دورية',
  },
  {
    id: 'wv-2',
    title: 'هيونداي سنتافي 2016 — 3.3L V6',
    vin: 'KMHSU81CDGU619204',
    label: 'رافعة 2 — سمكرة وميكانيك',
  },
  {
    id: 'wv-3',
    title: 'تويوتا برادو 2019 — 4.0L V6',
    vin: 'JTEBU3FJ9K5189302',
    label: 'قسم الكهرباء',
  },
];

export const CAR_BRANDS_LIST = [
  'تويوتا Toyota',
  'لكزس Lexus',
  'هيونداي Hyundai',
  'كيا Kia',
  'نيسان Nissan',
  'ميتسوبيشي Mitsubishi',
  'هوندا Honda',
  'مرسيدس Mercedes',
  'فورد Ford',
];

export const MODELS_BY_BRAND: Record<string, string[]> = {
  'تويوتا Toyota': ['كورولا', 'كامري', 'هايلوكس', 'برادو', 'لاندكروزر', 'راف فور', 'يارس'],
  'لكزس Lexus': ['ES350', 'LX570', 'RX350', 'IS300', 'GX460'],
  'هيونداي Hyundai': ['إلنترا', 'سوناتا', 'سنتافي', 'توسان', 'أكسنت'],
  'كيا Kia': ['سيراتو', 'أوبتيما', 'سبورتاج', 'سورينتو', 'ريو'],
  'نيسان Nissan': ['صني', 'باترول', 'ألتيما', 'نافارا', 'إكس تريل'],
  'ميتسوبيشي Mitsubishi': ['باجيرو', 'لانسر', 'L200', 'أوتلاندر'],
  'هوندا Honda': ['أكورد', 'سيفيك', 'CR-V', 'بايلوت'],
  'مرسيدس Mercedes': ['C-Class', 'E-Class', 'S-Class', 'GLC'],
  'فورد Ford': ['توروس', 'إكسبلورر', 'F-150', 'إيدج'],
};

export const YEMEN_RFQ_CITIES = [
  {
    id: 'sanaa',
    name: 'أمانة العاصمة (صنعاء)',
    districts: ['حدة / السبعين', 'شارع تعز / الصافية', 'الستين / مذبح', 'التحرير', 'شعوب / الحصبة'],
    matchedStores: 18,
  },
  {
    id: 'aden',
    name: 'عدن',
    districts: ['المنصورة', 'كريتر', 'الشيخ عثمان', 'خور مكسر', 'المعلا'],
    matchedStores: 11,
  },
  {
    id: 'taiz',
    name: 'تعز',
    districts: ['القاهرة', 'المظفر', 'الحوبان', 'صالة'],
    matchedStores: 9,
  },
  {
    id: 'ibb',
    name: 'إب',
    districts: ['الظهار', 'المشنة', 'يريم', 'القاعدة'],
    matchedStores: 7,
  },
  {
    id: 'hodeidah',
    name: 'الحديدة',
    districts: ['الحوك', 'الميناء', 'الحالي'],
    matchedStores: 6,
  },
  {
    id: 'hadramout',
    name: 'حضرموت',
    districts: ['المكلا', 'سيئون', 'الشحر'],
    matchedStores: 8,
  },
];

export const CONDITION_OPTIONS: Array<{
  id: RequestedPartCondition;
  title: string;
  description: string;
}> = [
  {
    id: 'new_original',
    title: 'أصلي وكالة / مصنع (OEM)',
    description: 'قطع جديدة معتمدة بضمان الوكيل أو المصنع الأصلي',
  },
  {
    id: 'new_aftermarket',
    title: 'بديل تجاري معتمد',
    description: 'شركات بديلة عالية الجودة بسعر اقتصادي',
  },
  {
    id: 'used_salvage',
    title: 'تشليح / مستعمل نظيف',
    description: 'قطع مفكوكة بحالة ممتازة مع إلزام التاجر بالصور الفعلية',
  },
  {
    id: 'any',
    title: 'جميع الخيارات المتاحة',
    description: 'استقبال عروض الجديد والتشليح للمقارنة بينها',
  },
];