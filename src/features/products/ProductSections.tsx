import React from 'react';
import { ChevronDown, Flame } from 'lucide-react';
import ProductCard from './Components/ProductCard';

const ProductSections = () => {
  // بيانات تجريبية (Mock Data)
 const products = [
     { id: 2, storeName: 'متجر السلام', productName: 'فلتر زيت تويوتا أصلي', price: 18.00, rating: 5, reviews: 950, imageIcon: '🛢️' },
     { id: 5, storeName: 'أوتو بارت', productName: 'فلتر زيت هيونداي / كيا', price: 16.00, rating: 5, reviews: 720, imageIcon: '🛢️' },
     { id: 8, storeName: 'متجر السجاد', productName: 'طقم بواجي وكالة', price: 15.00, rating: 4.5, reviews: 610, imageIcon: '🔌' },
     { id: 3, storeName: 'المركز الكوري', productName: 'ديسك فرامل سيراميك', price: 45.00, rating: 4.5, reviews: 880, imageIcon: '💿' },
     { id: 7, storeName: 'العالمي للزيوت', productName: 'بطارية 60 أمبير', price: 65.00, rating: 4.5, reviews: 650, imageIcon: '🔋' },
     { id: 4, storeName: 'شركة النور', productName: 'بطارية كورية 70 أمبير', price: 78.00, rating: 4.5, reviews: 760, imageIcon: '🔋' },
     { id: 1, storeName: 'الوكيل المعتمد', productName: 'طقم بواجي ليزر إيريديوم', price: 35.00, rating: 5, reviews: 1240, imageIcon: '🔌' },
    { id: 6, storeName: 'الشرق للقطع', productName: 'ديسك فرامل خلفي', price: 42.00, rating: 4, reviews: 690, imageIcon: '💿' },
  ];

  return (
    <div className="bg-slate-50 py-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
        
        {/* ================= القسم الأول: أحدث المنتجات ================= */}
        <section>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-black text-slate-900 mb-2">أحدث المنتجات من مختلف المتاجر</h2>
              <p className="text-slate-500 text-lg">اكتشف تشكيلة واسعة من قطع الغيار الأصلية والتجارية المتوفرة لدى شركائنا</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-xl px-4 py-2.5 flex items-center shadow-sm cursor-pointer hover:bg-gray-50 transition-colors">
              <span className="text-gray-500 ml-2 font-semibold text-sm">ترتيب حسب:</span>
              <span className="font-bold text-slate-800 text-sm">للأحدث</span>
              <ChevronDown size={16} className="mr-3 text-gray-400" />
            </div>
          </div>

         
         <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
        </section>


        
          <div className="text-center mt-12">
            <button className="bg-white border-2 border-gray-200 text-slate-800 font-bold py-3 px-10 rounded-full hover:border-slate-300 hover:bg-slate-50 transition-all shadow-sm">
              تصفح كل المنتجات الأكثر طلباً
            </button>
          </div>

      </div>
    </div>
  );
};

export default ProductSections;