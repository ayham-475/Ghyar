import React from 'react';
import { ChevronDown, Flame } from 'lucide-react';
import ProductCard, { ProductCardProps } from './Components/ProductCard'; 

const TopRequestedProducts: React.FC = () => {
  // تحديد نوع المصفوفة بصرامة باستخدام الواجهة المستوردة
  const products: ProductCardProps[] = [
    { id: 1, storeName: 'الوكيل المعتمد', productName: 'طقم بواجي ليزر إيريديوم', price: 35.00, rating: 5, reviews: 1240, imageIcon: '🔌' },
    { id: 2, storeName: 'متجر السلام', productName: 'فلتر زيت تويوتا أصلي', price: 18.00, rating: 5, reviews: 950, imageIcon: '🛢️' },
    { id: 3, storeName: 'المركز الكوري', productName: 'ديسك فرامل سيراميك', price: 45.00, rating: 4.5, reviews: 880, imageIcon: '💿' },
    { id: 4, storeName: 'شركة النور', productName: 'بطارية كورية 70 أمبير', price: 78.00, rating: 4.5, reviews: 760, imageIcon: '🔋' },
    { id: 5, storeName: 'أوتو بارت', productName: 'فلتر زيت هيونداي / كيا', price: 16.00, rating: 5, reviews: 720, imageIcon: '🛢️' },
    { id: 6, storeName: 'الشرق للقطع', productName: 'ديسك فرامل خلفي', price: 42.00, rating: 4, reviews: 690, imageIcon: '💿' },
    { id: 7, storeName: 'العالمي للزيوت', productName: 'بطارية 60 أمبير', price: 65.00, rating: 4.5, reviews: 650, imageIcon: '🔋' },
    { id: 8, storeName: 'متجر السجاد', productName: 'طقم بواجي وكالة', price: 15.00, rating: 4.5, reviews: 610, imageIcon: '🔌' },
  ];

  return (
    <section className="bg-slate-200 py-16" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ================= Header Section ================= */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 relative">
          <div>
            <h2 className="text-3xl font-black text-slate-900 mb-2 flex items-center gap-3 relative inline-block">
              المنتجات الأكثر طلباً في السوق
              <div className="absolute -top-4 -left-6 bg-orange-500 rounded-full p-1.5 shadow-md">
                <Flame className="text-white fill-white" size={16} />
              </div>
            </h2>
            <p className="text-slate-500 text-lg">
              القطع الأكثر مبيعاً وبحثاً من قبل العملاء وأصحاب الورش خلال هذا الأسبوع
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl px-5 py-3 flex items-center shadow-sm cursor-pointer hover:bg-gray-50 transition-colors group">
            <span className="text-gray-500 ml-2 font-semibold text-sm">ترتيب حسب:</span>
            <span className="font-bold text-red-500 text-sm group-hover:text-red-600 transition-colors">الأكثر مبيعاً</span>
            <ChevronDown size={18} className="mr-4 text-gray-400" />
          </div>
        </div>

        {/* ================= Products Grid ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-12">
          {products.map((product) => (
            <ProductCard 
              key={product.id} 
              storeName={product.storeName}
              productName={product.productName}
              price={product.price}
              rating={product.rating}
              reviews={product.reviews}
              imageIcon={product.imageIcon}
            />
          ))}
        </div>

        {/* ================= Call to Action ================= */}
        <div className="text-center mt-4">
          <button className="bg-white border border-gray-200 text-slate-900 font-bold py-4 px-12 rounded-full hover:shadow-md hover:border-slate-300 hover:-translate-y-1 transition-all duration-300 text-lg">
            تصفح كل المنتجات الأكثر طلباً
          </button>
        </div>

      </div>
    </section>
  );
};

export default TopRequestedProducts;