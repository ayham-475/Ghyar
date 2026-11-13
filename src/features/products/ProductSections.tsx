import React from 'react';
import { ChevronDown, Heart, ShoppingCart, Eye } from 'lucide-react';
import Link from 'next/link';
// ==========================================
// 1. مكون بطاقة المنتج (ProductCard)
// ==========================================
const ProductCard = ({ 
  id,
  brand, 
  productName, 
  mpn, 
  price, 
  netPrice, 
  imageUrl, 
  inStock
}) => {
  return (
    // تم تحديد عرض ثابت وصغير للبطاقة (w-[240px]) لتطابق الصورة
    <div dir="ltr" className="relative flex flex-col bg-white rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)] transition-all duration-300 w-[240px] shrink-0 overflow-hidden text-right">
      
      {/* زر المفضلة الدائري (في الجهة اليسرى) */}
      <button className="absolute top-3 left-3 w-8 h-8 rounded-full border border-gray-100 bg-white flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-200 transition-colors z-10 shadow-sm">
        <Heart size={16} />
      </button>

      {/* مساحة الصورة */}
      <div className="relative w-full h-[160px] p-4 flex items-center justify-center bg-white">
        <div className="text-[60px] opacity-90 drop-shadow-sm">{imageUrl}</div>
      </div>

      {/* تفاصيل المنتج */}
      <div className="p-4 flex flex-col flex-grow border-t border-gray-50">
        
        {/* الماركة */}
        <span className="text-[#FF5A00] font-bold text-[10px] tracking-wider uppercase mb-1.5">
          {brand}
        </span>
        
        {/* اسم المنتج */}
        <h3 className="text-slate-800 font-bold text-[13px] leading-relaxed mb-3 line-clamp-2 min-h-[40px]">
          {productName}
        </h3>
        
        {/* رقم القطعة MPN */}
        <div className="flex items-center justify-end gap-1.5 mb-4">
          <span className="bg-gray-100 text-gray-600 text-[11px] px-2 py-0.5 rounded font-mono">
            {mpn}
          </span>
          <span className="text-gray-400 text-[11px] font-medium">:MPN</span>
        </div>

        {/* خط فاصل */}
        <div className="h-px w-full bg-gray-100 mb-4 mt-auto"></div>

        {/* الأسعار */}
        <div className="mb-4 flex flex-col items-end">
          <div className="flex items-baseline gap-1.5 flex-row-reverse">
            <span className="text-gray-900 font-bold text-sm">ر.ي</span>
            <span className="text-gray-900 font-black text-[22px] tracking-tight">{price.toLocaleString()}</span>
          </div>
          <div className="flex items-center gap-1 text-[11px] text-gray-400 mt-0.5 flex-row-reverse">
            <span>ر.ي</span>
            <span>{netPrice.toLocaleString()}</span>
            <span>:الصافي</span>
          </div>
        </div>

        {/* الأزرار (أضف للسلة على اليمين + معاينة على اليسار) */}
        <div className="flex gap-2">
          <Link href={`/product/${id}`}>
           <button className="w-[40px] h-[40px] rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-slate-800 hover:bg-gray-50 transition-colors shrink-0">
            <Eye size={18} />

          </button>
          </Link>
          {inStock ? (
            <button className="flex-1 bg-[#00D084] hover:bg-[#00B875] text-white rounded-lg flex items-center justify-center gap-2 py-2 transition-colors">
              <span className="text-[13px] font-bold">أضف للسلة</span>
              <ShoppingCart size={16} />
            </button>
          ) : (
            <button className="flex-1 bg-gray-200 text-gray-400 rounded-lg flex items-center justify-center gap-2 py-2 cursor-not-allowed">
              <span className="text-[13px] font-bold">غير متوفر</span>
              <ShoppingCart size={16} />
            </button>
          )}
          
         
        </div>
        
      </div>
    </div>
  );
};

// ==========================================
// 2. المكون الرئيسي (ProductSections) 
// ==========================================
const ProductSections = () => {
  // بيانات تجريبية 
  const products = [
    { id: 1, brand: 'DENSO', productName: 'فلتر هواء مكيف أصلي لاندكروزر', mpn: '87139', price: 6500, netPrice: 6000, imageUrl: '🌬️', inStock: true },
    { id: 2, brand: 'NGK', productName: 'موبينة إشعال نيسان صني و سنترا', mpn: 'U5014', price: 14000, netPrice: 13600, imageUrl: '⚡', inStock: false },
    { id: 3, brand: 'HYUNDAI', productName: 'فحمات فرامل أمامية أصلية سنتافي / توسان', mpn: '58101-2WA00', price: 8500, netPrice: 8200, imageUrl: '🗜️', inStock: false },
    { id: 4, brand: 'BOSCH', productName: 'طقم بواجي إيريديوم ليزر فائق الأداء', mpn: 'FR7NPP332', price: 12000, netPrice: 11500, imageUrl: '🔌', inStock: true },
    { id: 5, brand: 'BREMBO', productName: 'ديسك فرامل خلفي نيسان وانفينيتي G35', mpn: '0973562X', price: 18500, netPrice: 17900, imageUrl: '💿', inStock: true },
    { id: 6, brand: 'TOYOTA', productName: 'تويوتا فلتر زيت أصلي كامري وكورولا', mpn: '04152-YZZA1', price: 4500, netPrice: 4200, imageUrl: '🛢️', inStock: true },
    { id: 7, brand: 'AISIN', productName: 'طرمبة ماء أصلية محرك 4 سلندر', mpn: 'WPT-140', price: 21000, netPrice: 20500, imageUrl: '💧', inStock: true },
  ];

  return (
    <div className="bg-[#F9FAFB] py-16 font-sans" dir="rtl">
      
      {/* توسيع عرض الشاشة إلى max-w-[1600px] لإعطاء مساحة أكبر لعرض البطاقات براحة */}
      <div className="max-w-[1600px] w-[96%] mx-auto space-y-16">
        
        <section>
          
          {/* عنوان القسم */}
          <div className="flex justify-between items-center mb-8 gap-4">
            
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-2.5 flex items-center shadow-sm cursor-pointer hover:bg-gray-50 transition-colors w-fit">
              <ChevronDown size={14} className="ml-3 text-gray-400" />
              <span className="font-bold text-slate-800 text-[12px] ml-2">للأحدث</span>
              <span className="text-gray-500 text-[12px]">ترتيب حسب:</span>
            </div>

           
          </div>

          {/* حاوية السكرول (بدون أزرار التنقل) */}
          {/* تم استخدام gap-5 لتباعد مريح، وإخفاء شريط التمرير برمجياً */}
          <div className="flex overflow-x-auto gap-5 pb-6 pt-2 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {/* عكسنا ترتيب المصفوفة لتبدأ من اليمين (حسب ترتيب الصورة) */}
            {[...products].reverse().map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

        </section>
        
      </div>
    </div>
  );
};

export default ProductSections;