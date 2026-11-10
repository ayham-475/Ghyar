import React from 'react';
import { Mail, Phone, MapPin, Settings } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 bg-[#0B132B] text-slate-300 pt-8 pb-4 border-t-[6px] border-blue-600 max-h-[50vh] overflow-y-auto" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* صندوق النشرة البريدية */}
        <div className="bg-slate-800/50 rounded-2xl p-6 mb-8 flex flex-col lg:flex-row justify-between items-center shadow-lg border border-slate-700/50 backdrop-blur-sm">
          <div className="mb-4 lg:mb-0 text-center lg:text-right">
            <h3 className="text-xl font-bold text-white mb-2">انضم إلى نشرتنا البريدية</h3>
            <p className="text-slate-400 text-sm">احصل على أحدث عروض قطع الغيار وخصومات التجار مباشرة في بريدك</p>
          </div>
          <div className="w-full lg:w-1/2 flex gap-3">
            <input 
              type="email" 
              placeholder="أدخل بريدك الإلكتروني هنا..." 
              className="w-full bg-[#0E172A] border border-slate-600 text-white rounded-xl px-4 py-2 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all placeholder-slate-500 text-sm"
            />
            <button className="bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold px-6 py-2 rounded-xl transition-colors whitespace-nowrap active:scale-95 text-sm">
              اشترك الآن
            </button>
          </div>
        </div>

        {/* شبكة الروابط */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 border-b border-slate-800 pb-8">
          
          {/* العمود الأول: العلامة التجارية */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="text-amber-500" size={28} />
              <h2 className="text-3xl font-black text-white">غِيَار</h2>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-4 max-w-sm">
              المنصة الأولى والأكبر في اليمن المتخصصة في قطاع غيار السيارات. نربط بين أفضل المتاجر والمستهلكين لتوفير قطع أصلية وتجربة آمنة.
            </p>
            {/* أيقونات التواصل الاجتماعي */}
            <div className="flex gap-3">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social, i) => (
                <a key={i} href="#" className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center hover:bg-blue-600 transition-colors text-white">
                  <span className="sr-only">{social}</span>
                  {/* استبدل بحروف أو أيقونات حقيقية */}
                  <div className="w-3 h-3 bg-slate-400 rounded-sm"></div>
                </a>
              ))}
            </div>
          </div>

          {/* روابط سريعة */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">روابط سريعة</h3>
            <ul className="space-y-3 text-sm">
              {['تصفح المنتجات', 'الماركات المتوفرة', 'العروض الخاصة', 'تتبع حالة طلبي'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2">
                    <span className="text-xs text-blue-500">◀</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* للتجار والشركاء */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">للتجار والشركاء</h3>
            <ul className="space-y-3 text-sm">
              {['انضم إلينا كتاجر', 'تسجيل دخول التجار', 'سياسة العمولة والمبيعات', 'الأسئلة الشائعة للشركاء', 'طلبات الجملة والموردين'].map((link, i) => (
                <li key={i}>
                  <a href="#" className="text-slate-400 hover:text-amber-500 transition-colors flex items-center gap-2">
                    <span className="text-xs text-blue-500">◀</span> {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* خدمة العملاء */}
          <div>
            <h3 className="text-white font-bold text-base mb-4">خدمة العملاء</h3>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-2 text-slate-400">
                <Phone size={16} className="text-amber-500" /> +967 770 123 456
              </li>
              <li className="flex items-center gap-2 text-slate-400">
                <Mail size={16} className="text-amber-500" /> info@ghyar-yemen.com
              </li>
              <li className="flex items-start gap-2 text-slate-400">
                <MapPin size={16} className="text-amber-500 flex-shrink-0 mt-0.5" /> صنعاء، شارع الزبيري - اليمن
              </li>
            </ul>
            <div className="mt-4 flex gap-2">
               {/* أزرار التطبيقات */}
               <div className="bg-slate-800 text-[9px] text-white py-1.5 px-2 rounded-lg border border-slate-700">App Store</div>
               <div className="bg-slate-800 text-[9px] text-white py-1.5 px-2 rounded-lg border border-slate-700">Google Play</div>
            </div>
          </div>

        </div>

        {/* الشريط السفلي */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-4 gap-4 text-xs">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700 text-slate-300">الدفع عند الاستلام</span>
            <span className="bg-slate-800 px-2 py-1 rounded border border-slate-700 text-slate-300">محافظ إلكترونية</span>
            <span className="text-slate-400 font-bold tracking-widest text-sm">VISA</span>
            <span className="text-slate-400 font-bold tracking-widest text-sm">MC</span>
          </div>
          <div className="text-slate-500 text-center md:text-right">
            جميع الحقوق محفوظة © 2026 لمنصة غيار (Ghyar). صُنع بحب في اليمن.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;