// مثال في صفحة الورشة: src/app/(buyer)/workshops/page.tsx
'use client';

import { Wrench } from 'lucide-react';
import HeroSearchSection from '../../../features/products/HeroSearchSection';
import ProductSections, {
  mapInventoryToProductCards,
} from '../../../features/products/ProductSections';
import TopStoresSection from '../../../features/products/TopStoresSection';
import { useSellerInventory } from '../../../features/inventory/hooks/useSellerInventory';
import { WORKSHOP_SUPPLIERS_MOCK } from '../../../features/products/mockStores';
import StorefrontHeader from '../../../Components/shared/StorefrontHeader';
import CarBrandsSection from '../../../features/products/CarBrandsSection';
import { WorkshopBulkQuoteBox } from '../../../features/buyer/buyer-home/worshops/WorkshopBulkQuoteBox';
import { LiveIncomingQuotesTable } from '../../../features/buyer/buyer-home/worshops/LiveIncomingQuotesTable';
import { FrequentWorkshopReorders } from '../../../features/buyer/buyer-home/worshops/FrequentWorkshopReorders';
export default function WorkshopsHomePage() {
  const { items, isLoading } = useSellerInventory();
  const b2bCards = mapInventoryToProductCards(items);

  return (
    <>
      {/* 1. يكتشف تلقائياً أن المستخدم workshop */}
      <StorefrontHeader />
      
      <HeroSearchSection />
      <WorkshopBulkQuoteBox />
      <LiveIncomingQuotesTable />

      {/* 2. يعرض أسعار الجملة B2B ومقدار التوفير تلقائياً */}
      <ProductSections
        title="كتالوج التوريد السريع للورش"
        subtitle="أسعار الجملة المعتمدة (B2B) مع إظهار الرصيد المتوفر في المستودع"
        eyebrow="خصم قطاع الأعمال مفعّل"
        icon={<Wrench size={20} />}
        iconContainerClass="bg-[#0A1128] text-[#FDE047]"
        products={b2bCards}
        isLoading={isLoading}
        pricingMode="b2b"
        viewAllHref="/search?mode=b2b"
        viewAllLabel="كتالوج الجملة الكامل"
      />

      {/* 3. يعرض موردي الجملة مع شارات B2B والفاتورة الضريبية وزر التسعير */}
      <TopStoresSection
        stores={WORKSHOP_SUPPLIERS_MOCK}
        audience="workshop"
      />
     <CarBrandsSection />
     <FrequentWorkshopReorders /> 

    </>
  );
}