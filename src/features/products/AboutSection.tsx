import React from 'react';
import { 
  Target, 
  ShieldCheck, 
  Zap, 
  Users, 
  Wrench, 
  TrendingUp,
  CheckCircle2
} from 'lucide-react';

export default function AboutSection() {
  return (
    <section className="py-20 bg-white relative overflow-hidden" dir="rtl">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-50 rounded-full blur-3xl opacity-50 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-50 rounded-full blur-3xl opacity-50 translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Content Split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          
          {/* Right Text Content */}
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 text-sm font-bold mb-6 border border-amber-200">
              <Target className="w-4 h-4" />
              <span>من نحن</span>
            </div>
            
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#09111E] leading-tight mb-6">
              نحن نقود مستقبل <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-blue-600 to-blue-400">
                تجارة قطع الغيار
              </span> في المنطقة
            </h2>
            
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              انطلقنا برؤية طموحة لحل أعقد مشاكل سلسلة التوريد في قطاع السيارات. نحن لسنا مجرد متجر إلكتروني، بل 
              <strong className="text-slate-900 mx-1">منصة تكنولوجية متكاملة</strong> 
              تربط أفضل الموردين المعتمدين بالورش وأصحاب المركبات، لضمان حصولك على القطعة الصحيحة، بالسعر العادل، وفي أسرع وقت ممكن.
            </p>

            {/* Bullet Points */}
            <ul className="space-y-4 mb-10">
              {[
                'مطابقة دقيقة للقطع عبر تقنية فحص رقم الهيكل (VIN).',
                'بنية تحتية تدعم تعدد المتاجر والفروع لضمان توفر المخزون.',
                'تسعير شفاف وتنافسي بين كبرى محلات قطع الغيار.'
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="mt-1 bg-emerald-100 p-1 rounded-full shrink-0">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  </div>
                  <span className="text-slate-700 font-medium">{item}</span>
                </li>
              ))}
            </ul>

            <button className="bg-[#09111E] hover:bg-slate-800 text-white font-bold px-8 py-3.5 rounded-xl transition-colors shadow-lg shadow-slate-900/20">
              انضم إلى شبكة الموردين
            </button>
          </div>

          {/* Left Visual Composition (Abstract & Stats) */}
          <div className="relative">
            {/* Main Abstract Graphic Area */}
            <div className="relative h-[450px] w-full rounded-3xl bg-gradient-to-br from-[#09111E] to-[#051C2C] p-8 overflow-hidden shadow-2xl border border-slate-800 flex items-center justify-center">
              
              {/* Decorative Tech Rings inside the dark box */}
              <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none">
                <div className="w-64 h-64 border border-blue-400 rounded-full animate-[spin_20s_linear_infinite]" />
                <div className="absolute w-80 h-80 border border-dashed border-amber-400 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
              </div>

              <div className="relative z-10 text-center">
                <div className="w-20 h-20 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl rotate-12 hover:rotate-0 transition-transform duration-500">
                  <Wrench className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-black text-white mb-2">منظومة متكاملة</h3>
                <p className="text-slate-400 text-sm max-w-xs mx-auto">
                  بنية سحابية قوية لمعالجة آلاف الطلبات وإدارة المخزون الموزع لحظياً.
                </p>
              </div>
            </div>

            {/* Floating Stats Cards */}
            <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 animate-[bounce_4s_infinite_ease-in-out]">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-2xl font-black text-slate-900">+10K</span>
                <span className="text-xs font-bold text-slate-500">عميل وورشة صيانة</span>
              </div>
            </div>

            <div className="absolute top-12 -left-6 bg-white p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 animate-[bounce_5s_infinite_ease-in-out_reverse]">
              <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center text-amber-600 shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <span className="block text-2xl font-black text-slate-900">+250</span>
                <span className="text-xs font-bold text-slate-500">متجر ومورد معتمد</span>
              </div>
            </div>

          </div>
        </div>

        {/* Core Values Grid */}
        <div className="mt-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl font-black text-[#09111E] mb-3">ركائز قيمنا الأساسية</h3>
            <p className="text-slate-500 text-sm max-w-xl mx-auto">نلتزم بتقديم تجربة استثنائية مبنية على الشفافية، السرعة، والموثوقية.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ValueCard 
              icon={<ShieldCheck className="w-7 h-7" />}
              title="جودة مضمونة 100%"
              desc="نفرض معايير صارمة على موردينا. جميع القطع، سواء الأصلية أو التجارية، تخضع لسياسة استرجاع واضحة لضمان حقوقك."
              color="blue"
            />
            <ValueCard 
              icon={<Zap className="w-7 h-7" />}
              title="سرعة في الإنجاز"
              desc="وقت سيارتك المتعطلة مكلف. لذلك ربطنا المنصة بشبكة لوجستية متطورة تضمن تجهيز وتوصيل طلباتك في أوقات قياسية."
              color="amber"
            />
            <ValueCard 
              icon={<Target className="w-7 h-7" />}
              title="دقة التوافق التقني"
              desc="وداعاً للقطع غير المطابقة. محرك البحث لدينا والمدعوم برقم الهيكل (VIN) يضمن لك شراء القطعة المتوافقة مع سيارتك تماماً."
              color="slate"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

// --- Helper Component: Value Card ---
function ValueCard({ 
  icon, 
  title, 
  desc, 
  color 
}: { 
  icon: React.ReactNode, 
  title: string, 
  desc: string,
  color: 'blue' | 'amber' | 'slate'
}) {
  const colorStyles = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600 group-hover:text-white',
    amber: 'bg-amber-50 text-amber-600 border-amber-100 group-hover:bg-amber-500 group-hover:text-white',
    slate: 'bg-slate-100 text-slate-700 border-slate-200 group-hover:bg-[#09111E] group-hover:text-white',
  };

  return (
    <div className="group bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors duration-300 border ${colorStyles[color]}`}>
        {icon}
      </div>
      <h4 className="text-xl font-black text-slate-900 mb-3">{title}</h4>
      <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-600 transition-colors">
        {desc}
      </p>
    </div>
  );
}