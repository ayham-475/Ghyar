import React from 'react';
import { MapPin, Clock } from 'lucide-react';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
}

export const StepThreeDelivery = ({ onNext, onPrev }: StepProps) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">خدمات التوصيل وساعات العمل</h1>
        <p className="text-[13px] font-bold text-slate-500">حدد مناطق التوصيل وساعات عمل متجرك</p>
      </div>

      <div className="space-y-8">
        
        {/* مناطق التوصيل */}
        <div>
          <div className="flex justify-between items-center mb-4">
             <label className="block text-[13px] font-extrabold text-[#0F172A]">مناطق التوصيل</label>
             <button className="bg-[#0057FF] text-white px-4 py-1.5 rounded-lg text-[12px] font-black hover:bg-blue-700 transition-colors">إضافة منطقة</button>
          </div>

          <div className="bg-[#F8FAFC] border border-blue-100 rounded-xl p-3 flex justify-between items-center mb-4">
             <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-red-500" />
                <span className="text-[11px] font-black text-[#0057FF]">تحديد الموقع</span>
             </div>
             <span className="text-[11px] font-bold text-[#0F172A]" dir="ltr">إحداثيات المستودع: صنعاء (15.3694° N, 44.1910° E)</span>
          </div>

          {/* قائمة المناطق (Toggles) */}
          <div className="space-y-3">
             {[
               { name: 'أمانة العاصمة', active: true },
               { name: 'صنعاء الجديدة', active: true },
               { name: 'السبعين', active: true },
               { name: 'الحصبة', active: false },
               { name: 'بني حشيش', active: false },
             ].map((region, idx) => (
               <div key={idx} className="flex justify-between items-center px-4 py-3 border border-slate-200 rounded-xl bg-white">
                 <span className="text-[13px] font-black text-[#0F172A]">{region.name}</span>
                 {/* مفتاح التشغيل Toggle */}
                 <div className={`w-11 h-6 rounded-full p-1 transition-colors cursor-pointer flex ${region.active ? 'bg-[#0057FF] justify-end' : 'bg-slate-200 justify-start'}`}>
                   <div className="w-4 h-4 bg-white rounded-full shadow-sm"></div>
                 </div>
               </div>
             ))}
          </div>
        </div>

        {/* ساعات العمل */}
        <div>
           <label className="flex items-center gap-2 text-[13px] font-extrabold text-[#0F172A] mb-4">
             <Clock className="w-4 h-4 text-[#0057FF]" />
             ساعات العمل
           </label>
           
           <div className="flex items-center gap-4">
              <div className="flex-1">
                 <span className="block text-[11px] font-bold text-slate-500 mb-1.5">أيام العمل</span>
                 <select className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer">
                    <option>السبت - الخميس</option>
                 </select>
              </div>
              <div className="flex-1">
                 <span className="block text-[11px] font-bold text-slate-500 mb-1.5">من</span>
                 <select className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer" dir="ltr">
                    <option>08:00 ص</option>
                 </select>
              </div>
              <div className="flex-1">
                 <span className="block text-[11px] font-bold text-slate-500 mb-1.5">إلى</span>
                 <select className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-xl text-[13px] font-black text-[#0F172A] outline-none appearance-none cursor-pointer" dir="ltr">
                    <option>10:00 م</option>
                 </select>
              </div>
           </div>
        </div>

      </div>

      {/* أزرار التنقل */}
      <div className="flex gap-3 mt-8">
        <button onClick={onNext} className="flex-[2] bg-[#0057FF] hover:bg-blue-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98]">
          التالي
        </button>
        <button onClick={onPrev} className="flex-1 bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] h-[54px] rounded-xl text-[15px] font-black transition-colors">
          السابق
        </button>
      </div>
    </div>
  );
};