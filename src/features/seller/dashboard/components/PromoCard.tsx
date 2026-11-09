import React from 'react';
import Image from 'next/image';
import { ArrowLeft } from 'lucide-react';

export const PromoCard = () => {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#0A1128] to-[#111A3A] p-5 text-white relative overflow-hidden flex flex-col justify-between shadow-md  W-800 h-[180px]">
      <div className="relative z-10 w-[60%]">
        <h2 className="text-[17px] font-black mb-1.5 leading-tight">مع <span className="text-yellow-400">AutoPartsPro</span><br/>أعمالك تنمو بشكل أكبر</h2>
        <p className="text-[11px] text-slate-300 font-bold mb-4 leading-relaxed">منصة متكاملة لبيع قطع غيار السيارات<br/>بسهولة وأمان</p>
        <button className="bg-yellow-400 hover:bg-yellow-500 text-[#0A1128] px-3 py-1.5 rounded-lg font-black text-[11px] flex items-center gap-1.5 transition-colors w-fit">
          إدارة متجرك الآن <ArrowLeft className="w-3 h-3" />
        </button>
      </div>
      
      {/* صورة السيارة (سيتم استخدام صورة حقيقية للسيارة الزرقاء في التصميم) */}
      <div className="absolute left-[-10px] bottom-2 w-[160px] h-[90px] z-0">
         <Image 
           src="/OIP.webp" 
           alt="Promo Car" 
           fill 
           className="object-contain drop-shadow-xl" 
           sizes="(max-width: 768px) 100vw, 200px"
         />
      </div>
    </div>
  );
};