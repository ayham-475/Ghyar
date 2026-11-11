import React from 'react';
import { ChevronDown, Heart, ShoppingCart, Eye, Flame } from 'lucide-react';

// ==========================================
// 1. مكون بطاقة المنتج (ProductCard) - مطابق تماماً للتصميم السابق
// ==========================================
const ProductCard = ({ 
  brand, 
  productName, 
  mpn, 
  price, 
  netPrice, 
  imageUrl, 
  inStock
}) => {
  return (
    <div className="relative flex flex-col bg-white rounded-xl border border-gray-100 hover:border-gray-300 hover:shadow-[0_8px_25px_rgba(0,0,0,0.05)] transition-all duration-300 w-[240px] shrink-0 overflow-hidden text-right">
      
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
          
          <button className="w-[40px] h-[40px] rounded-lg border border-gray-200 bg-white flex items-center justify-center text-gray-400 hover:text-slate-800 hover:bg-gray-50 transition-colors shrink-0">
            <Eye size={18} />
          </button>
        </div>
        
      </div>
    </div>
  );
};

// ==========================================
// 2. المكون الرئيسي (TopRequestedProducts)
// ==========================================
const TopRequestedProducts = () => {
  // بيانات تجريبية جديدة ومختلفة (الأكثر طلباً)
  const products = [
    { id: 1, brand: 'NISSAN', productName: 'زيت قير أوتوماتيك سي في تي NS-3', mpn: 'KLE53-00004', price: 22000, netPrice: 21500, imageUrl: '🛢️', inStock: true },
    { id: 2, brand: 'ACDELCO', productName: 'بطارية 70 أمبير أصلية مع الضمان', mpn: '48-AGM', price: 45000, netPrice: 43500, imageUrl: '🔋', inStock: false },
    { id: 3, brand: 'TOYOTA', productName: 'فحمات فرامل أمامية يارس كورولا', mpn: '04465-52320', price: 12500, netPrice: 12000, imageUrl: '🗜️', inStock: true },
    { id: 4, brand: 'HONDA', productName: 'فلتر هواء مكيف أكورد وسيفيك', mpn: '80292-SDA', price: 7500, netPrice: 7000, imageUrl: '🌬️', inStock: true },
    { id: 5, brand: 'FORD', productName: 'بواجي موتر كرافت أصلية', mpn: 'SP-530', price: 15000, netPrice: 14500, imageUrl: '🔌', inStock: true },
    { id: 6, brand: 'KIA', productName: 'فلتر زيت محرك سورينتو وسبورتاج', mpn: '26320-3CAA0', price: 3500, netPrice: 3200, imageUrl: '🛢️', inStock: true },
    { id: 7, brand: 'MAZDA', productName: 'مساعد أمامي يمين أصلي', mpn: 'KD35-34-700', price: 35000, netPrice: 34000, imageUrl: '🔧', inStock: false },
  ];

  return (
    <div className="bg-[#F9FAFB] py-16 font-sans border-t border-gray-100" dir="rtl">
      
      {/* الحاوية متطابقة تماماً مع القسم السابق: max-w-[1600px] */}
      <div className="max-w-[1600px] w-[96%] mx-auto space-y-16">
        
        <section>
          
          {/* عنوان القسم مطابق للقسم السابق مع تغيير النصوص وإضافة أيقونة النار */}
          <div className="flex justify-between items-center mb-8 gap-4">
             <h2 className="text-[26px] font-black text-slate-900 leading-tight flex items-center gap-2.5">
              المنتجات الأكثر طلباً في السوق
              <div className="bg-orange-100 p-1.5 rounded-full">
                <Flame className="text-orange-500 fill-orange-500" size={20} />
              </div>
            </h2> 
            <div className="bg-white border border-gray-200 rounded-lg px-4 py-2.5 flex items-center shadow-sm cursor-pointer hover:bg-gray-50 transition-colors w-fit">
              <ChevronDown size={14} className="ml-3 text-gray-400" />
              <span className="font-bold text-red-500 text-[12px] ml-2">الأكثر مبيعاً</span>
              <span className="text-gray-500 text-[12px]">ترتيب حسب:</span>
            </div>

           
          </div>

          {/* حاوية السكرول المخفي (نفس الكلاسات بالظبط لضمان التطابق 100%) */}
          <div className="flex overflow-x-auto gap-5 pb-6 pt-2 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {[...products].reverse().map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

        </section>
        
      </div>
    </div>
  );
};

export default TopRequestedProducts;