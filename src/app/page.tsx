import Image from "next/image";
import { CategoryIcon } from "../Components/shared/CategoryIcons";
import HeroSearchSection from "./HeroSearchSection";
import MainCategoriesSection from "../features/categories/MainCategoriesSection";
import GuestHeader from "../Components/layout/GuestHeader";
import TopRequestedProducts from "../features/products/TopRequestedProducts";
import ProductSections from "../features/products/ProductSections";
import CarBrandsSection from "../features/products/CarBrandsSection";
import {Footer} from "../Components/layout/Footer";
// import { ThemContextProvider } from "../Hooks/UseContext/ThemContext";
export default function Home() {
 
  return (
    // <ThemContextProvider>
    <div dir="rtl" className=" ">  
         <GuestHeader />
         <HeroSearchSection />
         <MainCategoriesSection />
         {/* <ProductCard  /> */}
        
         <ProductSections />
         <TopRequestedProducts />
         <CarBrandsSection />
         <Footer />
    </div>
    // </ThemContextProvider>
  );
}
