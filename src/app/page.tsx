//hi nothin happens but to github
//hi nothin happens but to github
//hi nothin happens but to github
import Image from "next/image";
import HeroSearchSection from "../features/products/HeroSearchSection";
import MainCategoriesSection from "../features/categories/MainCategoriesSection";
import TopRequestedProducts from "../features/products/TopRequestedProducts";
import ProductSections from "../features/products/ProductSections";
import CarBrandsSection from "../features/products/CarBrandsSection";
import TopStoresSection from "../features/products/TopStoresSection";
import PromotionalOffers from "../features/products/PromotionalOffers";
import AboutSection from "../features/products/AboutSection";
import ContactSection from "../features/products/ContactSection";
import { WORKSHOP_SUPPLIERS_MOCK } from "../features/products/mockStores";
// import { Footer } from "../Components/layout/Footer";
import StorefrontHeader from "../Components/shared/StorefrontHeader"
import HomeProductsSectionWrapper from "../features/buyer/buyer-home/components/shared/HomeProductsSectionWrapper";
import {Wrench  } from 'lucide-react';
export default async function Home() {
  return (
    <div dir="rtl">  
         <StorefrontHeader />
       
         {/* إضافة id لكل قسم لر  بطه بالناف بار */}
         <div id="hero"><HeroSearchSection /></div>
         <div id="categories"><MainCategoriesSection /></div>
         <div id="products" ><HomeProductsSectionWrapper 
                title="المنتجات الأكثر تقييما  "
                subtitle="القطع الأعلى تقييماً ومبيعاً لدى الورش وأصحاب المركبات"
                eyebrow="خصم قطاع الأعمال مفعّل"
                icon={<Wrench size={20} />}
                 iconContainerClass="bg-[#0A1128] text-[#FDE047]"
        
          
                 pricingMode="b2b"
                 viewAllHref="/search?mode=b2b"
                 viewAllLabel="كتالوج الجملة الكامل"   
          /></div>
         <div id="top-requested">
          <HomeProductsSectionWrapper
           title="المنتجات الأكثر طلباً في السوق"
           subtitle="القطع الأعلى تقييماً ومبيعاً لدى الورش وأصحاب المركبات"
            eyebrow="خصم قطاع الأعمال مفعّل"
                icon={<Wrench size={20} />}
                 iconContainerClass="bg-[#0A1128] text-[#FDE047]"
        
          
                 pricingMode="b2b"
                 viewAllHref="/search?mode=b2b"
                 viewAllLabel="كتالوج الجملة الكامل"
         
         /></div>
         <div id="stores"><TopStoresSection stores={WORKSHOP_SUPPLIERS_MOCK}/></div>
         <div id="brands"><CarBrandsSection /></div>
         <div id="offers"><PromotionalOffers /></div>
         <div id="about"><AboutSection /></div>
         <div id="contact"><ContactSection /></div>
         {/* <Footer /> */}
    </div>
  );
}


