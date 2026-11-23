// مثال في صفحة العميل: src/app/(buyer)/client/page.tsx
'use client';

import { Flame, ShieldCheck } from 'lucide-react';
import HeroSearchSection from '../../../features/products/HeroSearchSection';
import ProductSections, {
  mapInventoryToProductCards,
} from '../../../features/products/ProductSections';
import TopStoresSection from '../../../features/products/TopStoresSection';
import { useSellerInventory } from '../../../features/inventory/hooks/useSellerInventory';
import { CLIENT_STORES_MOCK } from '../../../features/products/mockStores';
export default function ClientHomePage() {
  const { items, isLoading } = useSellerInventory();
  const productCards = mapInventoryToProductCards(items);

  return (
    <>
      {/* 1. يكتشف تلقائياً أن المستخدم customer */}
      <HeroSearchSection />

      {/* 2. القسم الأول: قطع مضافة حديثاً */}
      <ProductSections
        title="القطع المضافة حديثاً"
        subtitle="أحدث قطع الغيار الواردة من الموردين المعتمدين"
        products={productCards}
        isLoading={isLoading}
        viewAllHref="/search?sort=newest"
      />

      {/* 3. نفس المكون تماماً بقسم ثانٍ: الأكثر طلباً لسيارتك */}
      <ProductSections
        title="قطع الصيانة الأكثر طلباً"
        subtitle="فحمات وفلاتر وبواجي بضمان التوافق والاسترجاع"
        eyebrow="مختارة لك"
        icon={<Flame size={20} />}
        iconContainerClass="bg-amber-100 text-amber-600"
        sectionBgClass="bg-white"
        products={productCards.slice(0, 6)}
        isLoading={isLoading}
      />

      {/* 4. المتاجر المعتمدة للأفراد */}
      <TopStoresSection stores={CLIENT_STORES_MOCK} />
    </>
  );
}