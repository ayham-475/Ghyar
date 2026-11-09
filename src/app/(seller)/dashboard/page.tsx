import React from 'react';
import Image from 'next/image';
import { 
  ArrowLeft, ChevronDown, CheckCircle2, ShoppingCart, CreditCard, RotateCcw, 
  Wallet, Package, TrendingUp, HelpCircle, ShieldCheck, Zap
} from 'lucide-react';
import { SalesLineChart, OrderStatusPieChart } from '../../../features/seller/DashboardCharts';

// مكون إحصائية بسيط
const StatCard = ({ title, value, unit, bg, iconBg, trend, trendColor }: any) => (
  <div className={`${bg} rounded-2xl p-5 flex flex-col justify-between border border-slate-100 shadow-sm relative overflow-hidden`}>
    <div className="flex justify-between items-start mb-4 relative z-10">
      <h3 className="text-[13px] font-black text-slate-700">{title}</h3>
      <div className={`w-8 h-8 rounded-lg ${iconBg} flex items-center justify-center`}>
         {/* يمكن تمرير الأيقونة هنا، وضعت شكل بيضاوي كمثال تصويري */}
      </div>
    </div>
    <div className="relative z-10">
      <div className="flex items-baseline gap-1">
        <span className="text-2xl font-black text-[#0F172A]">{value}</span>
        <span className="text-[11px] font-bold text-slate-500">{unit}</span>
      </div>
      <div className={`mt-3 inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10px] font-black ${trendColor}`}>
        ↑ {trend}
      </div>
    </div>
  </div>
);

export default function SellerDashboardPage() {
  return (
    <div className="space-y-6">
      
      {/* الصف العلوي: الإعلان الإحصائيات (4 أعمدة) */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* إعلان الترقية (AutoPartsPro) */}
        <div className="md:col-span-1 rounded-2xl bg-gradient-to-br from-[#0A192F] to-[#112240] p-6 text-white relative overflow-hidden flex flex-col justify-between shadow-lg shadow-[#0A192F]/20">
          <div className="relative z-10">
            <h2 className="text-xl font-black mb-2 leading-tight">مع AutoPartsPro<br/>أعمالك تنمو بشكل أكبر</h2>
            <p className="text-xs text-slate-300 font-semibold mb-6">منصة متكاملة لبيع قطع غيار السيارات بسهولة وأمان</p>
          </div>
          <button className="relative z-10 bg-yellow-400 hover:bg-yellow-500 text-[#0A192F] px-4 py-2.5 rounded-xl font-black text-xs flex items-center w-fit gap-2 transition-colors">
            إدارة متجرك الآن <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          {/* شكل السيارة التجميلي */}
          <div className="absolute left-[-20px] bottom-0 w-[180px] h-[100px] opacity-20">
            <Image src="/car-wireframe.png" alt="Car" fill className="object-contain" />
          </div>
        </div>

        {/* كروت الإحصائيات (3 أعمدة) */}
        <div className="md:col-span-3 grid grid-cols-1 sm:grid-cols-3 gap-6">
           <StatCard title="إجمالي المبيعات" value="1,250,000" unit="ريال يمني" bg="bg-blue-50" iconBg="bg-blue-100" trend="12.5%" trendColor="bg-blue-100 text-blue-700" />
           <StatCard title="عدد الطلبات" value="245" unit="طلب" bg="bg-green-50" iconBg="bg-green-100" trend="18.2%" trendColor="bg-green-100 text-green-700" />
           <StatCard title="المنتجات النشطة" value="368" unit="منتج" bg="bg-purple-50" iconBg="bg-purple-100" trend="5.7%" trendColor="bg-purple-100 text-purple-700" />
           {/* يمكن إضافة كرت الرصيد المتاح هنا أو في مكان آخر */}
        </div>
      </div>

      {/* الصف الأوسط: الرسوم البيانية */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* مبيعات المتجر (رسم خطي) - يأخذ ثلثي المساحة */}
        <div className="lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black text-[#0F172A]">مبيعات المتجر خلال آخر 30 يوم</h3>
            <button className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50">
              آخر 30 يوم <ChevronDown className="w-4 h-4" />
            </button>
          </div>
          <SalesLineChart />
        </div>

        {/* حالة الطلبات (رسم دائري) - يأخذ ثلث المساحة */}
        <div className="lg:col-span-1 bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col">
          <h3 className="font-black text-[#0F172A] mb-6">حالة الطلبات</h3>
          <div className="flex-1 flex flex-col justify-center">
            <OrderStatusPieChart />
            {/* مفاتيح الألوان (Legend) */}
            <div className="mt-4 space-y-2">
              {[
                { label: 'جديدة', value: 45, color: 'bg-blue-500' },
                { label: 'قيد التجهيز', value: 62, color: 'bg-orange-500' },
                { label: 'جاهزة للتسليم', value: 48, color: 'bg-emerald-500' },
                { label: 'مكتملة', value: 90, color: 'bg-slate-900' },
              ].map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-[13px] font-bold text-slate-600">
                  <div className="flex items-center gap-2">
                    <span className={`w-2.5 h-2.5 rounded-full ${item.color}`}></span>
                    {item.label}
                  </div>
                  <span>{item.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* الصف السفلي: الإشعارات، المنتجات المبيعة، أحدث الطلبات */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* أحدث الإشعارات */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-[320px] flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-black text-[#0F172A]">أحدث الإشعارات</h3>
            <button className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">عرض الكل <ArrowLeft className="w-3 h-3"/></button>
          </div>
          <div className="flex-1 overflow-y-auto pr-2 space-y-4 custom-scrollbar">
            {/* إشعار 1 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-800 leading-tight mb-1">تم قبول عرضك على طلب رقم #1025</p>
                <p className="text-[10px] font-bold text-slate-400">منذ 5 دقائق</p>
              </div>
            </div>
             {/* إشعار 2 */}
             <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                <ShoppingCart className="w-4 h-4 text-orange-600" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-800 leading-tight mb-1">طلب جديد رقم #1026 بانتظار التسعير</p>
                <p className="text-[10px] font-bold text-slate-400">منذ 12 دقيقة</p>
              </div>
            </div>
            {/* إشعار 3 */}
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                <CreditCard className="w-4 h-4 text-blue-600" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-800 leading-tight mb-1">تم إتمام عملية الدفع للطلب #1024</p>
                <p className="text-[10px] font-bold text-slate-400">منذ 30 دقيقة</p>
              </div>
            </div>
             {/* إشعار 4 */}
             <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <RotateCcw className="w-4 h-4 text-red-600" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-slate-800 leading-tight mb-1">طلب إرجاع جديد رقم #R-007</p>
                <p className="text-[10px] font-bold text-slate-400">منذ ساعة</p>
              </div>
            </div>
          </div>
        </div>

        {/* أكثر المنتجات مبيعاً */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-[320px]">
           <div className="flex justify-between items-center mb-5">
            <h3 className="font-black text-[#0F172A]">أكثر المنتجات مبيعاً</h3>
            <button className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">عرض الكل <ArrowLeft className="w-3 h-3"/></button>
          </div>
          <div className="grid grid-cols-2 gap-4">
             {/* منتج 1 */}
             <div className="flex flex-col items-center p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                <div className="w-16 h-16 bg-slate-50 rounded-lg mb-2 flex items-center justify-center relative">
                   {/* صورة منتج */}
                   <span className="text-2xl">🚗</span> 
                </div>
                <h4 className="text-[12px] font-black text-slate-800 text-center">أقراص فرامل (فحمات)</h4>
                <p className="text-red-600 font-black text-[12px] mt-1">75,000 ريال</p>
             </div>
             {/* منتج 2 */}
             <div className="flex flex-col items-center p-3 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors">
                <div className="w-16 h-16 bg-slate-50 rounded-lg mb-2 flex items-center justify-center relative">
                   <span className="text-2xl">⚙️</span> 
                </div>
                <h4 className="text-[12px] font-black text-slate-800 text-center">بواجي احتراق تويوتا</h4>
                <p className="text-red-600 font-black text-[12px] mt-1">45,000 ريال</p>
             </div>
          </div>
        </div>

        {/* أحدث الطلبات (الجدول) */}
        <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm h-[320px] flex flex-col">
          <div className="flex justify-between items-center mb-5">
            <h3 className="font-black text-[#0F172A]">أحدث الطلبات</h3>
            <button className="text-xs font-bold text-blue-600 hover:underline flex items-center gap-1">عرض الكل <ArrowLeft className="w-3 h-3"/></button>
          </div>
          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-right text-[12px]">
              <thead className="text-slate-400 font-bold border-b border-slate-100">
                <tr>
                  <th className="pb-3 px-2 font-bold"># الطلب</th>
                  <th className="pb-3 px-2 font-bold">العميل</th>
                  <th className="pb-3 px-2 font-bold">المبلغ</th>
                  <th className="pb-3 px-2 font-bold">الحالة</th>
                  <th className="pb-3 px-2 font-bold">التاريخ</th>
                </tr>
              </thead>
              <tbody className="font-extrabold text-slate-700">
                <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="py-3 px-2 text-blue-600">#1026</td>
                  <td className="py-3 px-2">محمد علي</td>
                  <td className="py-3 px-2">275,000 ريال</td>
                  <td className="py-3 px-2"><span className="text-blue-600 bg-blue-50 px-2 py-1 rounded">جديد</span></td>
                  <td className="py-3 px-2 text-slate-400 text-[11px]">10:45 ص</td>
                </tr>
                <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="py-3 px-2 text-blue-600">#1025</td>
                  <td className="py-3 px-2">أحمد صالح</td>
                  <td className="py-3 px-2">320,000 ريال</td>
                  <td className="py-3 px-2"><span className="text-orange-600 bg-orange-50 px-2 py-1 rounded">قيد التجهيز</span></td>
                  <td className="py-3 px-2 text-slate-400 text-[11px]">09:30 ص</td>
                </tr>
                 <tr className="border-b border-slate-50 hover:bg-slate-50/50">
                  <td className="py-3 px-2 text-blue-600">#1024</td>
                  <td className="py-3 px-2">خالد محمد</td>
                  <td className="py-3 px-2">180,000 ريال</td>
                  <td className="py-3 px-2"><span className="text-slate-700 bg-slate-100 px-2 py-1 rounded">مكتمل</span></td>
                  <td className="py-3 px-2 text-slate-400 text-[11px]">08:20 ص</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* الشريط السفلي الترويجي (Footer Banner) */}
      <div className="bg-[#0A192F] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-white">
        <div className="flex items-center gap-6">
           <div className="flex items-center gap-2"><HelpCircle className="w-5 h-5 text-slate-400"/> <span className="text-sm font-bold">دعم فني متميز على مدار الساعة</span></div>
           <div className="flex items-center gap-2"><ShieldCheck className="w-5 h-5 text-slate-400"/> <span className="text-sm font-bold">أمان عالي في جميع المعاملات</span></div>
           <div className="flex items-center gap-2"><Zap className="w-5 h-5 text-slate-400"/> <span className="text-sm font-bold">سرعة في التنفيذ وتجهيز الطلبات</span></div>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm font-black">نصل بك إلى المزيد من العملاء .. AutoParts Pro</span>
          <button className="bg-yellow-400 text-[#0A192F] px-4 py-2 rounded-xl text-xs font-black">تطوير متجرك الآن</button>
        </div>
      </div>

    </div>
  );
}