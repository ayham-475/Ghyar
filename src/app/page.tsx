import Image from "next/image";
import HeroSearchSection from "./HeroSearchSection";
import MainCategoriesSection from "../features/categories/MainCategoriesSection";
import GuestHeader from "../Components/layout/GuestHeader";
import TopRequestedProducts from "../features/products/TopRequestedProducts";
import ProductSections from "../features/products/ProductSections";
import CarBrandsSection from "../features/products/CarBrandsSection";
import TopStoresSection from "../features/products/TopStoresSection";
import PromotionalOffers from "../features/products/PromotionalOffers";
import AboutSection from "../features/products/AboutSection";
// import { Footer } from "../Components/layout/Footer";
import ContactSection from "../features/products/ContactSection";
export default async function Home() {
  return (
    <div dir="rtl">  
         <GuestHeader />
         
         {/* إضافة id لكل قسم لربطه بالناف بار */}
         <div id="hero"><HeroSearchSection /></div>
         <div id="categories"><MainCategoriesSection /></div>
         <div id="products" ><ProductSections   /></div>
         <div id="top-requested"><TopRequestedProducts /></div>
         <div id="stores"><TopStoresSection /></div>
         <div id="brands"><CarBrandsSection /></div>
         <div id="offers"><PromotionalOffers /></div>
         <div id="about"><AboutSection /></div>
         <div id="contact"><ContactSection /></div>
         {/* <Footer /> */}
    </div>
  );
}


