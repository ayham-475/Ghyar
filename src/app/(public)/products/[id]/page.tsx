import ProductGallery from '../../../../features/products/Components/ProductGallery'
import ProductInfoCard from '../../../../features/products/Components/ProductInfoCard'
import ProductTabs from '../../../../features/products/Components/ProductTabs'
// import { ThemContext } from '../../../../Hooks/UseContext/ThemContext'
import { ProductDetails } from '../../../../features/products/types'
import { useContext } from 'react'

// بيانات تجريبية مطابقة للصورة المطلوبة
const MOCK_PRODUCT: ProductDetails = {
  id: 'brake-disc-001',
  name: 'ديسك فرامل أمامي عالي الأداء',
  brand: 'Toyota',
  partNumber: '43512-00060',
  price: 24500, // السعر بالريال اليمني (تقريبي لـ 45 دولار)
  originalPrice: 32600,
  discountPercentage: 25,
  rating: 4.8,
  reviewsCount: 24,
  inStock: true,
  compatibility: 'Toyota Corolla 2018-2020 | Yaris 2018-2022',
  description: 'ديسك فرامل أمامي أصلي ومُصمم خصيصاً لسيارات تويوتا لضمان أداء فرملة عالي الجودة ومقاومة للتآكل والحرارة الشديدة. يوفر هذا الديسك عمراً افتراضياً أطول، واستجابة سريعة للفرامل في مختلف ظروف القيادة، لضمان أعلى مستويات الأمان لك ولعائلتك.',
  images: [
    { id: 'img1', url: '/امامي.png', alt: 'ديسك فرامل أمامي' },
    { id: 'img2', url: '/يمين.png', alt: 'جانب ديسك الفرامل' },
    { id: 'img3', url: '/خلفي.png', alt: 'الوجه الخلفي للديسك' },
    { id: 'img4', url: '/يسار.png', alt: 'تفاصيل مسامير الديسك' },
  ],
};
// const them=useContext(ThemContext)

export default function ProductDetailsPage() {
  return (
    <div dir="ltr" className="min-h-screen bg-[#F4F6F9] pt-6 pb-20">
      <div className="max-w-[1280px] mx-auto px-6">
        
        {/* مسار التنقل البسيط (Breadcrumbs) */}
        <div className="flex items-center justify-end gap-2 text-[13px] font-bold text-slate-500 mb-6" dir="rtl">
          <span>الرئيسية</span>
          <span>/</span>
          <span>قطع الغيار</span>
          <span>/</span>
          <span>أنظمة الفرامل</span>
          <span>/</span>
          <span className="text-[#0EA5E9]">{MOCK_PRODUCT.name}</span>
        </div>

        {/* الشبكة العلوية: الصور والتفاصيل */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* الجانب الأيمن (معرض الصور) - 5 أعمدة */}
          <div className="lg:col-span-5 h-full">
            <ProductGallery images={MOCK_PRODUCT.images} />
          </div>

          {/* الجانب الأيسر (بطاقة التفاصيل) - 7 أعمدة */}
          <div className="lg:col-span-7 h-full">
            <ProductInfoCard product={MOCK_PRODUCT} />
          </div>
        </div>

        {/* التبويبات السفلية */}
        <div className="mt-8">
          <ProductTabs product={MOCK_PRODUCT} />
        </div>

      </div>
    </div>
  );
}