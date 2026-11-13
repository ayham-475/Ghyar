import React from 'react';
import { Download } from 'lucide-react';
import { Order, OrderStats } from '../../../features/orders/types'; // تأكد من صحة مسارك
import { OrderStatCard } from '../../../features/orders/components/OrderStatCard';

// 1. استدعاء المكون الأب الجديد بدلاً من الفلاتر والجدول المنفصلين
import { OrdersDashboard} from '../../../features/orders/components/OrderFilters'; // تأكد من صحة مسارك

// محاكاة جلب البيانات وفق معمارية التجزئة والشفافية المالية
async function fetchOrdersData() {
  const stats: OrderStats = { total: 245, new: 45, processing: 62, ready: 48, completed: 90 };
  const orders: Order[] = [
    {
      subOrderId: 'SUB-1026-A',
      parentOrderId: 'ORD-1026',
      reference: 'Quote #Q-884',
      referenceColor: 'blue',
      customerName: 'محمد علي',
      customerAddress: 'صنعاء - الدائري، جولة الجامعة',
      productsCount: '3 منتجات',
      deliveryType: 'توصيل للعميل',
      paymentStatus: 'مدفوع (جوالي ✓)',
      paymentType: 'paid',
      subTotalAmount: 275000, 
      platformCommission: 13750,
      netPayout: 261250,
      isFitmentVerified: true,
      date: '2024-05-15',
      time: '10:45 ص',
      status: 'جديد',
    },
    {
      subOrderId: 'SUB-1025-B',
      parentOrderId: 'ORD-1025',
      reference: 'طلب مباشر',
      referenceColor: 'slate',
      customerName: 'أحمد صالح',
      customerAddress: 'صنعاء - شارع الستين',
      productsCount: 'منتج واحد',
      deliveryType: 'توصيل للعميل',
      paymentStatus: 'الدفع عند الاستلام',
      paymentType: 'cod',
      subTotalAmount: 320000,
      platformCommission: 16000,
      netPayout: 304000,
      isFitmentVerified: false,
      date: '2024-05-14',
      time: '09:30 ص',
      status: 'قيد التجهيز',
    },
    {
      subOrderId: 'SUB-1024-A',
      parentOrderId: 'ORD-1024',
      reference: 'Quote #Q-879',
      referenceColor: 'blue',
      customerName: 'خالد محمد',
      customerAddress: 'صنعاء - حي الأصبحي',
      productsCount: '2 منتجات',
      deliveryType: 'استلام من المتجر',
      paymentStatus: 'مدفوع (كاش ✓)',
      paymentType: 'paid',
      subTotalAmount: 180000,
      platformCommission: 9000,
      netPayout: 171000,
      isFitmentVerified: true,
      date: '2024-05-13',
      time: '08:20 ص',
      status: 'جاهز للتسليم',
    },
    {
      subOrderId: 'SUB-1021-C',
      parentOrderId: 'ORD-1021',
      reference: 'ألغي أثناء التجهيز',
      referenceColor: 'red',
      customerName: 'ياسر القاضي',
      customerAddress: 'صنعاء - حدة',
      productsCount: 'منتج واحد',
      deliveryType: 'توصيل للعميل',
      paymentStatus: 'تمت تسوية الإلغاء',
      paymentType: 'settled',
      subTotalAmount: 145000,
      platformCommission: 0,
      netPayout: 145000,
      isFitmentVerified: false,
      date: '2024-05-10',
      time: '01:10 م',
      status: 'ملغي',
    }
  ];
  return { stats, orders };
}

export default async function SellerOrdersPage() {
  const { stats, orders } = await fetchOrdersData();

  return (
    <div className="space-y-6">
      
      {/* الترويسة العلوية */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#0F172A]">إدارة الطلبات</h1>
          <p className="text-sm font-bold text-slate-500 mt-1">متابعة وتجهيز كافة طلبات الشراء الواردة لمتجرك</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          تصدير الطلبات للطباعة
        </button>
      </div>

      {/* بطاقات الإحصائيات */}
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

      {/* 2. وضع المكون المدمج (لوحة التحكم بالفلاتر والجدول) بدلاً من المكونات المنفصلة */}
      <OrdersDashboard initialOrders={orders} />

    </div>
  );
}