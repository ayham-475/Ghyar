import Image from "next/image";
import HeroSearchSection from "../features/products/HeroSearchSection";
import MainCategoriesSection from "../features/categories/MainCategoriesSection";
import GuestHeader from "../Components/layout/GuestHeader";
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
export default async function Home() {
  return (
    <div dir="rtl">  
         <StorefrontHeader />
         
         {/* إضافة id لكل قسم لر  بطه بالناف بار */}
         <div id="hero"><HeroSearchSection /></div>
         <div id="categories"><MainCategoriesSection /></div>
         <div id="products" ><ProductSections   /></div>
         <div id="top-requested"><TopRequestedProducts /></div>
         <div id="stores"><TopStoresSection stores={WORKSHOP_SUPPLIERS_MOCK}/></div>
         <div id="brands"><CarBrandsSection /></div>
         <div id="offers"><PromotionalOffers /></div>
         <div id="about"><AboutSection /></div>
         <div id="contact"><ContactSection /></div>
         {/* <Footer /> */}
    </div>
  );
}


