import type { StoreCardItem } from "./TopStoresSection";

export const CLIENT_STORES_MOCK: StoreCardItem[] = [
  {
    id: 'store-101',
    slug: 'alamana-toyota',
    name: 'مركز الأمانة لقطع تويوتا',
    bannerUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
    rating: 4.9,
    reviewsCount: 1284,
    location: 'صنعاء - شارع تعز',
    deliveryTime: 'توصيل خلال 24 ساعة',
    specialties: ['تويوتا', 'لكزس', 'أصلي'],
    isVerified: true,
    trustScore: 98,
    returnPolicyDays: 7,
    supportsB2BWholesale: true,
    taxInvoiceAvailable: true,
    avgResponseMinutes: 12,
  },
  {
    id: 'store-204',
    slug: 'alrowad-japanese',
    name: 'الرواد لقطع الغيار اليابانية',
    bannerUrl:
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1633526543814-9718c8922b7a?auto=format&fit=crop&w=200&q=80',
    rating: 4.7,
    reviewsCount: 856,
    location: 'صنعاء - شارع الستين',
    deliveryTime: 'توصيل فوري',
    specialties: ['نيسان', 'هوندا', 'فحمات'],
    isVerified: true,
    trustScore: 95,
    returnPolicyDays: 5,
    supportsB2BWholesale: true,
    taxInvoiceAvailable: true,
    avgResponseMinutes: 18,
  },
    {
    id: 'store-101',
    slug: 'alamana-toyota',
    name: 'مركز الأمانة لقطع تويوتا',
    bannerUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
    rating: 4.9,
    reviewsCount: 1284,
    location: 'صنعاء - شارع تعز',
    deliveryTime: 'توصيل خلال 24 ساعة',
    specialties: ['تويوتا', 'لكزس', 'أصلي'],
    isVerified: true,
    trustScore: 98,
    returnPolicyDays: 7,
    supportsB2BWholesale: true,
    taxInvoiceAvailable: true,
    avgResponseMinutes: 12,
  },
  {
    id: 'store-309',
    slug: 'qimmat-engines',
    name: 'قمة المحركات والزيوت',
    bannerUrl:
      'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&w=200&q=80',
    rating: 4.8,
    reviewsCount: 2105,
    location: 'عدن - المنصورة',
    deliveryTime: 'شحن لجميع المحافظات',
    specialties: ['زيوت', 'بواجي', 'صيانة'],
    isVerified: true,
    trustScore: 99,
    returnPolicyDays: 3,
    supportsB2BWholesale: true,
    taxInvoiceAvailable: false,
    avgResponseMinutes: 25,
  },
];

export const WORKSHOP_SUPPLIERS_MOCK: StoreCardItem[] = [
  {
    id: 'store-101',
    slug: 'alamana-toyota',
    name: 'مركز الأمانة لتوريد الورش',
    bannerUrl:
      'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=200&q=80',
    rating: 4.9,
    reviewsCount: 1284,
    location: 'صنعاء - شارع تعز',
    deliveryTime: 'توصيل عاجل للورش خلال ساعة',
    specialties: ['تويوتا', 'لكزس', 'جملة B2B'],
    isVerified: true,
    trustScore: 98,
    returnPolicyDays: 7,
    supportsB2BWholesale: true,
    taxInvoiceAvailable: true,
    avgResponseMinutes: 10,
  },
  {
    id: 'store-204',
    slug: 'alrowad-japanese',
    name: 'الرواد للقطع اليابانية (جملة)',
    bannerUrl:
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=800&q=80',
    logoUrl:
      'https://images.unsplash.com/photo-1633526543814-9718c8922b7a?auto=format&fit=crop&w=200&q=80',
    rating: 4.8,
    reviewsCount: 856,
    location: 'صنعاء - شارع الستين',
    deliveryTime: 'توصيل في نفس اليوم',
    specialties: ['نيسان', 'هوندا', 'OEM'],
    isVerified: true,
    trustScore: 96,
    returnPolicyDays: 5,
    supportsB2BWholesale: true,
    taxInvoiceAvailable: true,
    avgResponseMinutes: 15,
  },
];
