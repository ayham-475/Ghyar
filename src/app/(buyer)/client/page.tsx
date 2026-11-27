// مثال في صفحة العميل: src/app/(buyer)/client/page.tsx
'use client';

import { Flame, ShieldCheck } from 'lucide-react';
import HeroSearchSection from '../../../features/products/HeroSearchSection';
import ProductSections from '../../../features/products/ProductSections';
import TopStoresSection from '../../../features/products/TopStoresSection';
import { CLIENT_STORES_MOCK } from '../../../features/products/mockStores';
import StorefrontHeader from '../../../Components/shared/StorefrontHeader';
import { QuickMaintenanceCategories } from '../../../features/buyer/buyer-home/client/QuickMaintenanceCategories';
import { ServiceKitsSection } from '../../../features/buyer/buyer-home/client/ServiceKitsSection';
import CarBrandsSection from '../../../features/products/CarBrandsSection';
import { useLogicProduct_cart_Comonents } from "../../../features/buyer/buyer-home/components/shared/ٍshared_Logic_cart_and_Products";

  
export default function ClientHomePage() {
  const {productCards,handleAddProductToCart,isLoading}=useLogicProduct_cart_Comonents();



  return (
    <>
    <StorefrontHeader />
    

      {/* 1. يكتشف تلقائياً أن المستخدم customer */}
      <HeroSearchSection />
       <QuickMaintenanceCategories />
      {/* 2. القسم الأول: قطع مضافة حديثاً */}
    <ProductSections
           title="قطع الصيانة الأكثر طلباً"
             subtitle="فحمات وفلاتر وبواجي بضمان التوافق والاسترجاع"
             eyebrow="مختارة لك"
            icon={<Flame size={20} />}
             iconContainerClass="bg-amber-100 text-amber-600"
            products={productCards}
            isLoading={isLoading}
            pricingMode="b2b"
            viewAllHref="/search?mode=b2b"
            viewAllLabel="كتالوج الجملة الكامل"
            onAddToCart={handleAddProductToCart}
          />
      {/* 3. نفس المكون تماماً بقسم ثانٍ: الأكثر طلباً لسيارتك */}
    

      {/* 4. المتاجر المعتمدة للأفراد */}
      <TopStoresSection  audience="workshop" stores={CLIENT_STORES_MOCK} />

      <ServiceKitsSection />
      <CarBrandsSection />
    </>
  );
}