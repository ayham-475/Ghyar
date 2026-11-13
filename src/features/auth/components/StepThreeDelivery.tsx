import React, { useState } from 'react';
import { MapPin, Clock, Truck, Building2, Plus, X, Search, Navigation } from 'lucide-react';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
}

export const StepThreeDelivery = ({ onNext, onPrev }: StepProps) => {
  const [deliveryOffered, setDeliveryOffered] = useState(true);
  const [selectedCity, setSelectedCity] = useState('صنعاء');
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);
  
  // جعل المناطق تفاعلية (Stateful)
  const [regions, setRegions] = useState([
    { id: 1, name: 'أمانة العاصمة', active: true },
    { id: 2, name: 'صنعاء الجديدة', active: true },
    { id: 3, name: 'السبعين', active: true },
    { id: 4, name: 'الحصبة', active: false },
    { id: 5, name: 'بني حشيش', active: false },
  ]);

  const toggleRegion = (id: number) => {
    setRegions(regions.map(region => 
      region.id === id ? { ...region, active: !region.active } : region
    ));
  };

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
      <div className="text-center mb-8">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">الخدمات اللوجستية وساعات العمل</h1>
        <p className="text-[13px] font-bold text-slate-500">حدد الموقع الجغرافي للمستودع ومناطق التوصيل المدعومة</p>
      </div>

      <div className="space-y-8">
        
        {/* القسم الأول: موقع المستودع (مستقل وإلزامي للجميع) */}
        <div className="space-y-4">
           <div>
             <label className="block text-[13px] font-extrabold text-[#0F172A] mb-3">المدينة الأساسية لتواجد المستودع <span className="text-red-500">*</span></label>
             <div className="relative">
                <select 
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full h-[54px] px-10 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[14px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer focus:border-[#0057FF] transition-colors"
                >
                  <option value="صنعاء">صنعاء</option>
                  <option value="عدن">عدن</option>
                  <option value="تعز">تعز</option>
                  <option value="حضرموت">حضرموت</option>
                </select>
                <Building2 className="absolute right-4 top-4 w-5 h-5 text-slate-400" />
             </div>
           </div>

           {/* إحداثيات المستودع - تم فصلها لتكون أساسية */}
           <div className="bg-white border-[2px] border-[#0057FF] rounded-xl p-3 flex justify-between items-center shadow-[0_0_0_4px_rgba(0,87,255,0.05)]">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-[#0057FF]" />
                </div>
                <div>
                  <span className="block text-[12px] font-black text-[#0F172A]">إحداثيات المستودع</span>
                  <span className="block text-[11px] font-bold text-slate-500" dir="ltr">15.3694° N, 44.1910° E</span>
                </div>
             </div>
             <button 
               onClick={() => setIsMapModalOpen(true)}
               className="bg-[#0057FF] text-white px-4 py-2 rounded-lg text-[11px] font-black hover:bg-blue-700 transition-colors shadow-sm"
             >
               تحديد على الخريطة
             </button>
           </div>
        </div>

        <div className="h-px w-full bg-slate-200"></div>

        {/* القسم الثاني: التوصيل للعملاء */}
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-xl">
             <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center">
                  <Truck className={`w-5 h-5 ${deliveryOffered ? 'text-[#0057FF]' : 'text-slate-500'}`} />
               </div>
               <div>
                 <p className="text-[13px] font-black text-[#0F172A] mb-0.5">هل تقدم خدمة التوصيل للعملاء؟</p>
                 <p className="text-[11px] font-bold text-slate-500">بمركبات المتجر أو عبر مناديب مستقلين</p>
               </div>
             </div>
             {/* Toggle */}
             <div 
               onClick={() => setDeliveryOffered(!deliveryOffered)}
               className={`w-12 h-6 rounded-full p-1 transition-all cursor-pointer flex items-center ${deliveryOffered ? 'bg-[#0057FF] justify-end' : 'bg-slate-300 justify-start'}`}
             >
               <div className="w-4 h-4 bg-white rounded-full shadow-md"></div>
             </div>
          </div>

          {/* مناطق التوصيل (تظهر فقط إذا وافق على التوصيل) */}
          {deliveryOffered && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300 bg-[#F8FAFC] border border-slate-200 rounded-xl p-4">
              <div className="flex justify-between items-center mb-4">
                 <div>
                   <label className="block text-[13px] font-extrabold text-[#0F172A]">مناطق التوصيل المدعومة</label>
                   <span className="text-[11px] font-bold text-slate-500">حدد الأحياء التي يمكنك التوصيل إليها في {selectedCity}</span>
                 </div>
                 <button className="flex items-center gap-1 bg-white border border-slate-300 text-[#0F172A] px-3 py-1.5 rounded-lg text-[11px] font-black hover:bg-slate-50 transition-colors shadow-sm">
                   <Plus className="w-3.5 h-3.5" />
                   إضافة منطقة
                 </button>
              </div>

              {/* قائمة المناطق التفاعلية */}
              <div className="space-y-2.5">
                 {regions.map((region) => (
                   <div 
                     key={region.id} 
                     onClick={() => toggleRegion(region.id)}
                     className={`flex justify-between items-center px-4 py-3 border rounded-xl bg-white cursor-pointer transition-all ${
                       region.active ? 'border-[#0057FF] shadow-sm' : 'border-slate-200 hover:border-slate-300'
                     }`}
                   >
                     <span className={`text-[13px] font-black ${region.active ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>{region.name}</span>
                     <div className={`w-11 h-6 rounded-full p-1 transition-all flex items-center ${region.active ? 'bg-[#0057FF] justify-end' : 'bg-slate-200 justify-start'}`}>
                       <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                     </div>
                   </div>
                 ))}
              </div>
            </div>
          )}
        </div>

        <div className="h-px w-full bg-slate-200"></div>

        {/* ساعات العمل */}
        <div>
           <label className="flex items-center gap-2 text-[13px] font-extrabold text-[#0F172A] mb-4">
             <Clock className="w-4 h-4 text-[#0057FF]" />
             أوقات دوام المنشأة (Working Hours)
           </label>
           
           <div className="flex items-center gap-4">
              <div className="flex-[2]">
                 <span className="block text-[11px] font-bold text-slate-500 mb-1.5">أيام العمل</span>
                 <select className="w-full h-[46px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer">
                    <option>السبت - الخميس</option>
                    <option>طوال أيام الأسبوع</option>
                 </select>
              </div>
              <div className="flex-1">
                 <span className="block text-[11px] font-bold text-slate-500 mb-1.5">من</span>
                 <select className="w-full h-[46px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer" dir="ltr">
                    <option>08:00 AM</option>
                 </select>
              </div>
              <div className="flex-1">
                 <span className="block text-[11px] font-bold text-slate-500 mb-1.5">إلى</span>
                 <select className="w-full h-[46px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer" dir="ltr">
                    <option>10:00 PM</option>
                 </select>
              </div>
           </div>
        </div>

      </div>

      {/* أزرار التنقل */}
      <div className="flex gap-3 mt-8">
        <button onClick={onNext} className="flex-[2] bg-[#0057FF] hover:bg-blue-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98]">
          التالي: التوثيق القانوني والمالي
        </button>
        <button onClick={onPrev} className="flex-1 bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] h-[54px] rounded-xl text-[15px] font-black transition-colors">
          السابق
        </button>
      </div>

      {/* النافذة المنبثقة للخريطة (Map Modal) */}
      {isMapModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-[90%] max-w-[400px] rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-slate-100">
              <h3 className="text-[15px] font-black text-[#0F172A]">تحديد موقع المستودع</h3>
              <button onClick={() => setIsMapModalOpen(false)} className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center hover:bg-slate-200 transition-colors">
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </div>
            
            {/* Modal Body (Map Placeholder) */}
            <div className="p-4 space-y-4">
              <div className="relative">
                <input type="text" placeholder="ابحث عن اسم شارع أو حي..." className="w-full h-[46px] px-10 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none focus:border-[#0057FF]" />
                <Search className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400" />
              </div>
              
              {/* خريطة وهمية (Placeholder) */}
              <div className="w-full h-[250px] bg-slate-100 rounded-xl border border-slate-200 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '16px 16px' }}></div>
                <Navigation className="w-8 h-8 text-[#0057FF] mb-2 z-10" />
                <span className="text-[12px] font-black text-slate-500 z-10">الخريطة التفاعلية (Google Maps)</span>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 bg-slate-50">
              <button 
                onClick={() => setIsMapModalOpen(false)}
                className="w-full h-[46px] bg-[#0057FF] hover:bg-blue-700 text-white rounded-xl text-[14px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98]"
              >
                تأكيد وحفظ الموقع
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};