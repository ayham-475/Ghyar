import React from 'react';
import Image from 'next/image';
import { ArrowLeft, Star } from 'lucide-react';

const PRODUCTS = [
  { name: 'أقراص الفرامل', price: '75,000 ريال', rating: 4.8, image: '/اقراص فرامل.webp' },
  { name: 'بواجي احتراق', price: '45,000 ريال', rating: 4.7, image: '/بواجي.webp' },
  { name: 'فلتر زيت', price: '25,000 ريال', rating: 4.3, image: '/فلاتر.webp' },
  { name: 'فلتر هواء', price: '30,000 ريال', rating: 4.7, image: '/فلتر هواء.webp' }
];

export const TopSellingProducts = () => {
  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm h-[340px] flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-[15px] font-black text-[#0F172A]">أكثر المنتجات مبيعاً</h3>
        <button className="text-[11px] font-bold text-blue-600 hover:underline flex items-center gap-1">عرض الكل <ArrowLeft className="w-3 h-3"/></button>
      </div>
      
      <div className="grid grid-cols-4 gap-3 flex-1">
        {PRODUCTS.map((product, idx) => (
          <div key={idx} className="flex flex-col items-center justify-between p-2">
            <div className="w-full aspect-square rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center relative overflow-hidden mb-2">
              <Image src={product.image} alt={product.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 150px" />
            </div>
            
            <div className="text-center w-full">
              <h4 className="text-[11px] font-black text-slate-800 mb-1 line-clamp-1">{product.name}</h4>
              <p className="text-red-600 font-black text-[11px] mb-1">{product.price}</p>
              
              <div className="flex items-center justify-center gap-1 mb-2">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-[10px] font-bold text-slate-500">{product.rating}</span>
              </div>
              
              <button className="w-full bg-blue-50 hover:bg-blue-100 text-blue-600 text-[10px] font-black py-1.5 rounded-lg transition-colors">
                إضافة
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};