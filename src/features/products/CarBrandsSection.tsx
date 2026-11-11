import React from 'react';
import { ArrowLeft } from 'lucide-react';

const CarBrandsSection = () => {
  // تم تحديث البيانات بروابط (URLs) خارجية حقيقية لتعمل مباشرة
  const brands = [
    { id: 1, nameAr: 'تويوتا', nameEn: 'TOYOTA', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Toyota_carlogo.svg' },
    { id: 2, nameAr: 'نيسان', nameEn: 'NISSAN', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/2/22/Nissan_2020_logo.svg' },
    { id: 3, nameAr: 'هيونداي', nameEn: 'HYUNDAI', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_Motor_Company_logo.svg' },
    { id: 4, nameAr: 'كيا', nameEn: 'KIA', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/4/47/KIA_logo2.svg' },
    { id: 5, nameAr: 'فورد', nameEn: 'FORD', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/Ford_Motor_Company_Logo.svg' },
    { id: 6, nameAr: 'شيفروليه', nameEn: 'CHEVROLET', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/1/1e/Chevrolet-logo.png' },
    { id: 7, nameAr: 'هوندا', nameEn: 'HONDA', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/7/7b/Honda_Logo.svg' },
    { id: 8, nameAr: 'مازدا', nameEn: 'MAZDA', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Mazda_Logo.png' },
    { id: 9, nameAr: 'مرسيدس', nameEn: 'MERCEDES', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/9/90/Mercedes-Logo.svg' },
    { id: 10, nameAr: 'بي إم دبليو', nameEn: 'BMW', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/BMW_logo_%28gray%29.svg' },
    { id: 11, nameAr: 'لكزس', nameEn: 'LEXUS', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Lexus_Division_emblem.svg' },
    { id: 12, nameAr: 'ميتسوبيشي', nameEn: 'MITSUBISHI', logoPath: 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Mitsubishi_logo.svg' },
  ];

  return (
    <div className="bg-white py-12 border-t border-slate-100" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* عنوان القسم */}
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900 leading-tight mb-1">
              تسوق حسب الماركة
            </h2>
            <p className="text-slate-500 text-sm font-medium">
              تصفح قطع الغيار حسب الشركة المصنعة لسيارتك
            </p>
          </div>
          
          <button className="text-orange-500 hover:text-orange-600 font-bold text-[13px] flex items-center gap-1.5 transition-colors group">
            عرض كل الماركات
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" strokeWidth={2.5} />
          </button>
        </div>

        {/* شبكة المستطيلات */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-6 gap-3 sm:gap-4">
          {brands.map((brand) => (
            <div 
              key={brand.id} 
              className="group relative h-16 sm:h-20 bg-white border border-gray-200 rounded-lg flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-300 hover:border-orange-400 hover:shadow-[0_4px_15px_rgba(251,146,60,0.1)] hover:-translate-y-0.5"
              title={brand.nameAr}
            >
              
              {/* الحاوية الخاصة بالصورة */}
              <div className="relative w-full h-full p-3 sm:p-4 flex items-center justify-center transition-all duration-300 opacity-60 grayscale group-hover:opacity-100 group-hover:grayscale-0">
                <img 
                  src={brand.logoPath} 
                  alt={brand.nameAr} 
                  className="object-contain w-full h-full drop-shadow-sm"
                /> 
              </div>

            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default CarBrandsSection;