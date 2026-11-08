import Image from "next/image";
import { CategoryIcon } from "../Components/shared/CategoryIcons";
import HeroSearchSection from "./HeroSearchSection";
import MainCategoriesSection from "../features/categories/MainCategoriesSection";
import GuestHeader from "../Components/layout/GuestHeader";
import TopRequestedProducts from "../features/products/TopRequestedProducts";
import ProductSections from "../features/products/ProductSections";
import Footer from "../Components/layout/Footer";
export default function Home() {
 
  return (
    
    <div>
         <GuestHeader />
         <HeroSearchSection />
         <MainCategoriesSection />
         {/* <ProductCard  /> */}
        
         <ProductSections />
         <TopRequestedProducts />
         <Footer />
    </div>
  );
}
