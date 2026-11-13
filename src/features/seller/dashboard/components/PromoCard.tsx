import { ArrowLeft } from 'lucide-react';
import Image from 'next/image';

export const PromoCard = () => {
  // تم إضافة "group" لتفعيل تأثيرات الماوس على العناصر الداخلية
  return (
    <div className="rounded-[24px] bg-[#0B1527] relative overflow-hidden shadow-lg w-full lg:w-[385px] shrink-0 h-[220px] flex items-center group">
      
      {/* 1. الصورة في كامل السيكشن */}
      <div className="absolute inset-0 w-full h-full z-0">
         <Image 
           src="/OIP.webp" 
           alt="Promo Car" 
           fill 
           className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-110" 
           sizes="(max-width: 768px) 100vw, 500px"
           priority
         />
         
         {/* 2. التدرج اللوني (Gradient) لحماية النص */}
         <div className="absolute inset-0 bg-gradient-to-l from-[#0B1527] via-[#0B1527]/85 to-[#0B1527]/10"></div>
      </div>

      {/* 3. محتوى النص */}
      <div className="relative z-10 p-6 w-full md:w-[75%] flex flex-col justify-center gap-3 text-right">
        <h2 className="text-[22px] font-black leading-[1.3] text-white">
          مع <span className="text-[#FCD34D] drop-shadow-md">AutoPartsPro</span><br/>أعمالك تنمو بشكل أكبر
        </h2>
        
        <p className="text-[12px] text-slate-200 font-medium leading-relaxed drop-shadow-sm">
          منصة متكاملة لبيع قطع غيار السيارات<br/>بسهولة وأمان
        </p>
        
        <button className="bg-[#FCD34D] hover:bg-yellow-400 text-black px-5 py-2.5 rounded-xl font-bold text-[12px] flex items-center justify-center gap-2 transition-all w-fit mt-1 shadow-lg hover:shadow-yellow-500/25 hover:-translate-x-1">
          <ArrowLeft className="w-4 h-4" strokeWidth={3} /> إدارة متجرك الآن 
        </button>
      </div>
      
    </div>
  );
};