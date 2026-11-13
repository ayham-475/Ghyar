'use client';

import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
// ==========================================
// 1. مكون نافذة السلة (Cart Modal) الديناميكية
// ==========================================
interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// بيانات المنتجات الأولية
const initialProducts = [
  { id: 1, name: 'وجيه رأس مكينة (كاسكيت)', model: 'LR065238', price: 19500, quantity: 1, imageIcon: '⚙️' },
  { id: 2, name: 'فلتر هواء مكيف أصلي', model: '87139-YZZ01', price: 6500, quantity: 2, imageIcon: '🌬️' },
  { id: 3, name: 'طقم بواجي ليزر إيريديوم', model: 'FR7NPP332', price: 12000, quantity: 1, imageIcon: '🔌' },
  { id: 4, name: 'فحمات فرامل أمامية', model: '58101-2WA00', price: 8500, quantity: 1, imageIcon: '🗜️' },
];

const CartModal = ({ isOpen, onClose }: CartModalProps) => {
  const [products, setProducts] = useState(initialProducts);

  // تحديث الكمية لمنتج معين
  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, quantity: newQuantity } : p))
    );
  };

// حذف منتج
  const removeProduct = (id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
};

  // حساب الإجماليات
  const subTotal = products.reduce((sum, p) => sum + p.price * p.quantity, 0);
  const vat = subTotal * 0.05; // ضريبة 5%
  const total = subTotal + vat;

  if (!isOpen) return null;

  return (  
    <div className="fixed inset-0 z-[100] flex items-center justify-center lg:justify-end lg:items-start lg:pt-24 lg:pl-20 bg-black/40 backdrop-blur-[2px] transition-all duration-300" dir="rtl">
      
      {/* صندوق السلة الرئيسي */}
      <div 
        className="bg-white w-[90%] sm:w-[420px] max-h-[85vh] flex flex-col rounded-2xl shadow-2xl p-5 relative animate-in fade-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()} 
      >
        
        {/* ================= الهيدر (ثابت) ================= */}
        <div className="flex justify-between items-center mb-4 shrink-0">
          <h2 className="text-xl font-black text-slate-800">
            سلة المشتريات <span className="text-sm font-bold text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full mr-1">{products.length}</span>
          </h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-slate-800 bg-gray-50 hover:bg-gray-100 rounded-full transition-colors p-1.5"
          >
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        {/* ================= قائمة المنتجات (قابلة للتمرير - Scrollable) ================= */}
        {/* تم تحديد اقصى ارتفاع وإخفاء شريط التمرير برمجياً */}
        <div className="flex-1 overflow-y-auto pr-1 pb-2 space-y-4 scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
          
          {products.length === 0 ? (
            <div className="text-center py-10 text-gray-400 font-bold">السلة فارغة حالياً</div>
          ) : (
            products.map((product) => (
              <div key={product.id} className="border border-gray-200 rounded-xl p-3.5 relative bg-white transition-all hover:border-gray-300 shadow-sm hover:shadow">
                
                {/* زر الحذف */}
                <button 
                  onClick={() => removeProduct(product.id)}
                  className="absolute top-3.5 left-3.5 bg-red-50 text-red-500 hover:bg-red-100 hover:text-red-600 p-1.5 rounded-lg transition-colors"
                >
                  <Trash2 size={15} />
                </button>

                <div className="flex gap-4">
                  {/* صورة المنتج */}
                  <div className="w-16 h-16 bg-gray-50 rounded-lg flex items-center justify-center shrink-0 border border-gray-100 text-3xl">
                    {product.imageIcon}
                  </div>

                  {/* تفاصيل المنتج */}
                  <div className="flex flex-col justify-between w-full">
                    <div className="pr-1">
                      <h3 className="font-bold text-slate-800 text-[14px] leading-tight mb-1 pl-8 line-clamp-1">
                        {product.name}
                      </h3>
                      <p className="text-[11px] text-gray-400 font-bold font-mono">
                        MPN: {product.model}
                      </p>
                    </div>

                    {/* التحكم بالكمية والسعر */}
                    <div className="flex justify-between items-end mt-3">
                      {/* أزرار الكمية */}
                      <div className="flex items-center border border-gray-200 rounded-lg h-7 overflow-hidden">
                        <button 
                          onClick={() => updateQuantity(product.id, product.quantity - 1)}
                          className="w-7 h-full flex items-center justify-center bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          <Minus size={13} />
                        </button>
                        <div className="w-8 h-full flex items-center justify-center font-bold text-[13px] text-slate-800 bg-white border-x border-gray-200">
                          {product.quantity}
                        </div>
                        <button 
                          onClick={() => updateQuantity(product.id, product.quantity + 1)}
                          className="w-7 h-full flex items-center justify-center bg-gray-50 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      
                      {/* السعر الإجمالي للمنتج الواحد (السعر * الكمية) */}
                      <div className="font-black text-slate-800 text-[14px]">
                        {(product.price * product.quantity).toLocaleString()} <span className="text-[10px] text-gray-500 font-bold">ر.ي</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* ================= الفوتر: ملخص الحساب والأزرار (ثابت بالأسفل) ================= */}
        {products.length > 0 && (
          <div className="shrink-0 mt-2 bg-white pt-3 border-t-[1.5px] border-dashed border-gray-200">
            
            <div className="space-y-2 mb-3 px-1">
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-gray-500 font-bold">المجموع الفرعي</span>
                <span className="font-bold text-slate-800">{subTotal.toLocaleString()} ر.ي</span>
              </div>
              <div className="flex justify-between items-center text-[12px]">
                <span className="text-gray-500 font-bold">الضريبة (5%)</span>
                <span className="font-bold text-slate-800">{vat.toLocaleString()} ر.ي</span>
              </div>
            </div>

            {/* صندوق الإجمالي */}
            <div className="bg-[#FFF4ED] rounded-xl p-3 flex justify-between items-center mb-4 border border-orange-100">
              <span className="font-black text-slate-800 text-[15px]">الإجمالي</span>
              <span className="font-black text-slate-900 text-lg tracking-tight">
                {total.toLocaleString()} <span className="text-xs">ر.ي</span>
              </span>
            </div>

            {/* الأزرار */}
            <div className="flex gap-2.5">
              <Link href="/cart">
              <button className="flex-1 bg-white border-[1.5px] border-gray-200 text-slate-700 hover:bg-gray-50 hover:text-slate-900 py-2.5 rounded-xl font-bold text-[13px] transition-all shadow-sm">
                عرض السلة
              </button>
              </Link>
              <Link href="/#">
              <button className="flex-1 bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white py-2.5 rounded-xl font-bold text-[13px] shadow-lg shadow-orange-500/25 transition-all">
                الدفع
              </button>
              </Link>
            </div>
          </div>
        )}

      </div>
      
      {/* طبقة إغلاق خارجية */}
      <div className="absolute inset-0 z-[-1]" onClick={onClose}></div>
    </div>
  );
};

export default CartModal;