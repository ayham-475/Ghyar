'use client';

import React, { useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  ShoppingCart,
  Eye,
  Sparkles,
  Package,
} from 'lucide-react';
import Link from 'next/link';
import {
  useSellerInventory,
  EnrichedInventoryItem,
} from '../inventory/hooks/useSellerInventory';

type SortOption = 'newest' | 'price_asc' | 'price_desc';

interface ProductCardProps {
  id: string;
  brand: string;
  productName: string;
  mpn: string;
  price: number;
  netPrice?: number;
  imageUrl?: string;
  inStock: boolean;
}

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
  inStock,
}: ProductCardProps) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div
      dir="rtl"
      className="relative flex flex-col bg-white rounded-2xl border border-slate-200/80 hover:border-slate-300 hover:shadow-[0_10px_28px_rgba(15,23,42,0.06)] transition-all duration-300 w-[215px] sm:w-[235px] md:w-[245px] shrink-0 snap-start overflow-hidden text-right"
    >
      {/* زر المفضلة التفاعلي */}
      <button
        type="button"
        onClick={() => setIsFavorite((prev) => !prev)}
        aria-label={isFavorite ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
        className={`absolute top-3 left-3 w-8 h-8 rounded-full border flex items-center justify-center transition-all z-10 shadow-xs cursor-pointer active:scale-90 ${
          isFavorite
            ? 'bg-red-50 border-red-200 text-red-500'
            : 'bg-white border-slate-100 text-slate-400 hover:text-red-500 hover:border-red-200'
        }`}
      >
        <Heart size={15} className={isFavorite ? 'fill-red-500' : ''} />
      </button>

      {/* شارة التوفر السريعة */}
      {!inStock && (
        <span className="absolute top-3 right-3 bg-slate-100 text-slate-500 text-[10px] font-extrabold px-2 py-0.5 rounded-md z-10">
          نفدت الكمية
        </span>
      )}

      {/* مساحة الصورة */}
      <Link
        href={`/products/${id}`}
        className="relative w-full h-[135px] sm:h-[155px] p-4 flex items-center justify-center bg-slate-50/40 group overflow-hidden"
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={productName}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <Package
            size={44}
            strokeWidth={1.5}
            className="text-slate-300 group-hover:scale-105 transition-transform duration-300"
          />
        )}
      </Link>

      {/* تفاصيل المنتج */}
      <div className="p-3.5 sm:p-4 flex flex-col flex-grow border-t border-slate-100">
        {/* الماركة */}
        <span
          dir="ltr"
          className="text-[#FF5A00] font-extrabold text-[10.5px] tracking-wider uppercase mb-1 text-right"
        >
          {brand}
        </span>

        {/* اسم المنتج */}
        <Link href={`/products/${id}`}>
          <h3 className="text-slate-800 hover:text-[#0057FF] font-extrabold text-[12.5px] sm:text-[13.5px] leading-snug mb-2.5 line-clamp-2 min-h-[38px] transition-colors">
            {productName}
          </h3>
        </Link>

        {/* رقم القطعة MPN */}
        <div className="flex items-center justify-start gap-1.5 mb-3.5">
          <span className="text-slate-400 text-[11px] font-bold">MPN:</span>
          <span
            dir="ltr"
            className="bg-slate-100 text-slate-700 text-[11px] font-bold px-2 py-0.5 rounded font-mono"
          >
            {mpn}
          </span>
        </div>

        {/* خط فاصل */}
        <div className="h-px w-full bg-slate-100 mb-3.5 mt-auto" />

        {/* الأسعار */}
        <div className="mb-3.5 flex flex-col items-start">
          <div className="flex items-baseline gap-1.5">
            <span
              dir="ltr"
              className="text-slate-900 font-black text-[20px] sm:text-[22px] tracking-tight"
            >
              {price.toLocaleString()}
            </span>
            <span className="text-slate-700 font-bold text-xs">ر.ي</span>
          </div>
          {netPrice !== undefined && netPrice > 0 && (
            <div className="flex items-center gap-1 text-[11px] text-slate-400 mt-0.5">
              <span>سعر الجملة:</span>
              <span dir="ltr" className="font-bold">
                {netPrice.toLocaleString()}
              </span>
              <span>ر.ي</span>
            </div>
          )}
        </div>

        {/* الأزرار (أضف للسلة على اليمين + معاينة على اليسار) */}
        <div className="flex items-center gap-2">
          {inStock ? (
            <button
              type="button"
              className="flex-1 h-[40px] bg-[#00D084] hover:bg-[#00B875] text-white rounded-xl flex items-center justify-center gap-1.5 px-3 transition-all active:scale-[0.98] cursor-pointer shadow-xs"
            >
              <ShoppingCart size={15} />
              <span className="text-[12.5px] font-extrabold">أضف للسلة</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="flex-1 h-[40px] bg-slate-100 text-slate-400 rounded-xl flex items-center justify-center gap-1.5 px-3 cursor-not-allowed"
            >
              <ShoppingCart size={15} />
              <span className="text-[12.5px] font-bold">غير متوفر</span>
            </button>
          )}

          <Link
            href={`/products/${id}`}
            aria-label={`معاينة ${productName}`}
            className="w-[40px] h-[40px] rounded-xl border border-slate-200 bg-white flex items-center justify-center text-slate-500 hover:text-[#0057FF] hover:border-blue-200 hover:bg-blue-50/50 transition-colors shrink-0"
          >
            <Eye size={17} />
          </Link>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 2. المكون الرئيسي (ProductSections)
// ==========================================
const ProductSections = () => {
  const { items, isLoading } = useSellerInventory();
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const scrollRef = useRef<HTMLDivElement | null>(null);

  // تحويل وترتيب البيانات القادمة من المخزون لتتوافق مع ProductCardProps
  const sortedProducts: ProductCardProps[] = useMemo(() => {
    const mapped: ProductCardProps[] = items.map((item: EnrichedInventoryItem) => ({
      id: item.id,
      brand: item.manufacturer || item.category || 'غيار',
      productName: item.name,
      mpn: item.oemNumber && item.oemNumber !== '—' ? item.oemNumber : item.sku,
      price: item.unitPrice,
      netPrice: item.b2bPrice,
      imageUrl: item.images?.[0],
      inStock: item.availableQty > 0,
    }));

    if (sortBy === 'price_asc') {
      return [...mapped].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price_desc') {
      return [...mapped].sort((a, b) => b.price - a.price);
    }
    return [...mapped].reverse();
  }, [items, sortBy]);

  const handleScroll = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -300 : 300,
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-[#F9FAFB] py-10 sm:py-16 font-sans" dir="rtl">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <section>
          {/* ترويسة القسم المتجاوبة */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 mb-6 sm:mb-8">
            <div className="flex items-center gap-2.5">
              <div className="bg-blue-100/80 p-2 rounded-xl text-[#0057FF]">
                <Sparkles size={20} />
              </div>
              <div>
                <h2 className="text-[20px] sm:text-[25px] font-black text-slate-900 leading-tight">
                  القطع المضافة حديثاً
                </h2>
                <p className="text-[12px] sm:text-[13px] font-semibold text-slate-500 mt-0.5">
                  أحدث قطع الغيار الواردة من الموردين المعتمدين
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between sm:justify-end gap-2.5">
              {/* قائمة الترتيب */}
              <div className="relative bg-white border border-slate-200 rounded-xl px-3.5 py-2 flex items-center shadow-2xs">
                <span className="text-slate-400 text-[11.5px] font-bold ml-1.5">
                  ترتيب حسب:
                </span>
                <select
                  aria-label="ترتيب المنتجات"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none bg-transparent font-extrabold text-slate-800 text-[12px] pl-5 focus:outline-none cursor-pointer"
                >
                  <option value="newest">الأحدث</option>
                  <option value="price_asc">الأقل سعراً</option>
                  <option value="price_desc">الأعلى سعراً</option>
                </select>
                <ChevronDown
                  size={14}
                  className="text-slate-400 pointer-events-none absolute left-3"
                />
              </div>

              {/* أزرار التمرير في التابلت والحاسوب */}
              <div className="hidden md:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleScroll('right')}
                  aria-label="السابق"
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight size={17} />
                </button>
                <button
                  type="button"
                  onClick={() => handleScroll('left')}
                  aria-label="التالي"
                  className="w-9 h-9 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft size={17} />
                </button>
              </div>
            </div>
          </div>

          {/* حاوية البطاقات الأفقية */}
          {isLoading ? (
            <div className="flex gap-3.5 sm:gap-5 overflow-hidden pb-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-[215px] sm:w-[235px] md:w-[245px] h-[340px] shrink-0 rounded-2xl bg-white border border-slate-200/80 p-4 animate-pulse flex flex-col gap-3"
                >
                  <div className="w-full h-[135px] bg-slate-100 rounded-xl" />
                  <div className="h-3 w-16 bg-slate-100 rounded" />
                  <div className="h-4 w-full bg-slate-100 rounded" />
                  <div className="h-6 w-24 bg-slate-100 rounded mt-auto" />
                  <div className="h-10 w-full bg-slate-100 rounded-xl" />
                </div>
              ))}
            </div>
          ) : sortedProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200/80 p-10 text-center text-slate-500 text-sm font-bold">
              لا توجد قطع غيار معروضة حالياً.
            </div>
          ) : (
            <div
              ref={scrollRef}
              className="flex overflow-x-auto gap-3.5 sm:gap-5 pb-4 pt-1 scroll-smooth snap-x snap-mandatory [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
            >
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default ProductSections;