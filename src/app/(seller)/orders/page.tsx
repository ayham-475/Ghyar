import React from 'react';
import { Download } from 'lucide-react';
import { Order, OrderStats } from '../../../features/orders/types';
import { OrderStatCard } from '../../../features/orders/components/OrderStatCard';
import { OrderFilters } from '../../../features/orders/components/OrderFilters';
import { OrdersTable } from '../../../features/orders/components/OrdersTable';

// دالة وهمية لمحاكاة جلب البيانات من الباك إند (.NET API)
async function fetchOrdersData() {
  // سيتم استبدالها بـ fetch('api/orders')
  const stats: OrderStats = { total: 245, new: 45, processing: 62, ready: 48, completed: 90 };
 const orders: Order[] = [
  {
    id: '#1026',
    reference: 'Quote #Q-884',
    referenceColor: 'blue',
    customerName: 'محمد علي',
    customerAddress: 'صنعاء - الدائري، جولة الجامعة',
    productsCount: '3 منتجات',
    deliveryType: 'توصيل للعميل',
    paymentStatus: 'مدفوع (جوالي ✓)',
    paymentType: 'paid',
    totalAmount: 275000,
    date: '2024-05-15',
    time: '10:45 ص',
    status: 'جديد',
  },
  {
    id: '#1025',
    reference: 'طلب مباشر',
    referenceColor: 'slate',
    customerName: 'أحمد صالح',
    customerAddress: 'صنعاء - شارع الستين الجنوبي',
    productsCount: 'منتج واحد',
    deliveryType: 'توصيل للعميل',
    paymentStatus: 'الدفع عند الاستلام',
    paymentType: 'cod',
    totalAmount: 320000,
    date: '2024-05-14',
    time: '09:30 ص',
    status: 'قيد التجهيز',
  },
  {
    id: '#1024',
    reference: 'Quote #Q-879',
    referenceColor: 'blue',
    customerName: 'خالد محمد',
    customerAddress: 'صنعاء - حي الأصبحي',
    productsCount: '2 منتجات',
    deliveryType: 'استلام من المتجر',
    paymentStatus: 'مدفوع (كاش ✓)',
    paymentType: 'paid',
    totalAmount: 180000,
    date: '2024-05-13',
    time: '08:20 ص',
    status: 'مكتمل',
  },
  {
    id: '#1023',
    reference: 'Quote #Q-871',
    referenceColor: 'blue',
    customerName: 'علي حسن',
    customerAddress: 'صنعاء - شارع تعز، جولة 45',
    productsCount: '4 منتجات',
    deliveryType: 'توصيل للعميل',
    paymentStatus: 'مدفوع (الكريمي ✓)',
    paymentType: 'paid',
    totalAmount: 210000,
    date: '2024-05-12',
    time: '07:15 ص',
    status: 'جاهز للتسليم',
  },
  {
    id: '#1022',
    reference: 'طلب ورشة معتمدة',
    referenceColor: 'slate',
    customerName: 'ورشة الأمل الحديثة',
    customerAddress: 'صنعاء - الحصبة، شارع مازدا',
    productsCount: '5 منتجات',
    deliveryType: 'توصيل للورشة',
    paymentStatus: 'مدفوع (ون كاش ✓)',
    paymentType: 'paid',
    totalAmount: 490000,
    date: '2024-05-11',
    time: '04:50 م',
    status: 'مكتمل',
  },
  {
    id: '#1021',
    reference: 'ألغي أثناء التجهيز',
    referenceColor: 'red',
    customerName: 'ياسر القاضي',
    customerAddress: 'صنعاء - حدة، جولة المصباحي',
    productsCount: 'منتج واحد',
    deliveryType: 'استلام من المتجر',
    paymentStatus: 'تمت تسوية الإلغاء',
    paymentType: 'settled',
    totalAmount: 145000,
    date: '2024-05-10',
    time: '01:10 م',
    status: 'ملغي',
  },
  // طلبات إضافية لمعاينة السكرول العمودي (Scroll)
  {
    id: '#1020',
    reference: 'Quote #Q-865',
    referenceColor: 'blue',
    customerName: 'عبدالرحمن السقاف',
    customerAddress: 'صنعاء - شارع الزبيري',
    productsCount: '2 منتجات',
    deliveryType: 'توصيل للعميل',
    paymentStatus: 'مدفوع (جوالي ✓)',
    paymentType: 'paid',
    totalAmount: 165000,
    date: '2024-05-09',
    time: '11:20 ص',
    status: 'مكتمل',
  },
  {
    id: '#1019',
    reference: 'طلب مباشر',
    referenceColor: 'slate',
    customerName: 'نبيل العولقي',
    customerAddress: 'صنعاء - شملان',
    productsCount: '3 منتجات',
    deliveryType: 'توصيل للعميل',
    paymentStatus: 'الدفع عند الاستلام',
    paymentType: 'cod',
    totalAmount: 290000,
    date: '2024-05-08',
    time: '03:15 م',
    status: 'جاهز للتسليم',
  },
];
  return { stats, orders };
}

export default async function SellerOrdersPage() {
  // جلب البيانات من السيرفر (بدون useState أو useEffect!)
  const { stats, orders } = await fetchOrdersData();

  return (
    <div className="space-y-6">
      
      {/* 1. الترويسة العلوية */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0F172A]">إدارة الطلبات</h1>
          <p className="text-sm font-bold text-slate-500 mt-1">متابعة وتجهيز كافة طلبات الشراء الواردة لمتجرك</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          تصدير الطلبات
        </button>
      </div>

      {/* 2. بطاقات الإحصائيات (مكون OrderStatCard المعاد استخدامه) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <OrderStatCard 
          title="جميع الطلبات" value={stats.total} unit="طلب" percentage="100%" subtext="إجمالي الطلبات"
          isActive={true} borderColor="border-blue-500" dotColor="bg-blue-500"
        />
        <OrderStatCard 
          title="طلبات جديدة" value={stats.new} unit="طلب" 
          subBadge={{ label: 'بانتظار التأكيد', bg: 'bg-blue-50', text: 'text-blue-600' }}
          borderColor="border-blue-500" dotColor="bg-blue-500"
        />
        <OrderStatCard 
          title="قيد التجهيز" value={stats.processing} unit="طلب" 
          subBadge={{ label: 'جاري التحضير', bg: 'bg-orange-50', text: 'text-orange-600' }}
          borderColor="border-orange-500" dotColor="bg-orange-500"
        />
        <OrderStatCard 
          title="جاهزة للتسليم" value={stats.ready} unit="طلب" 
          subBadge={{ label: 'بانتظار المندوب', bg: 'bg-purple-50', text: 'text-purple-600' }}
          borderColor="border-purple-500" dotColor="bg-purple-500"
        />
        <OrderStatCard 
          title="طلبات مكتملة" value={stats.completed} unit="طلب" 
          subBadge={{ label: 'تم التسليم', bg: 'bg-emerald-50', text: 'text-emerald-600' }}
          borderColor="border-emerald-500" dotColor="bg-emerald-500"
        />
      </div>

      {/* 3. الفلاتر المعزولة */}
      <OrderFilters />

      {/* 4. الجدول الممرر له البيانات كـ Props */}
      <OrdersTable orders={orders} />

    </div>
  );
}