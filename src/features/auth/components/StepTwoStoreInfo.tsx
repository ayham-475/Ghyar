import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
}

export const StepTwoStoreInfo = ({ onNext, onPrev }: StepProps) => {
  const [selectedActivity, setSelectedActivity] = useState('متجر قطع غيار');

  const BRANDS = [
    'تويوتا Toyota', 'لكزس Lexus', 'هيونداي Hyundai', 'كيا Kia',
    'نيسان Nissan', 'ميتسوبيشي', 'مرسيدس', 'فورد Ford'
  ];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-8">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">معلومات المتجر والتخصص</h1>
        <p className="text-[13px] font-bold text-slate-500">حدد نوع المتجر، حالة القطع المتوفرة، والعلامات التجارية التي تتخصص بها</p>
      </div>

      <div className="space-y-6">
        
        {/* نوع المتجر / النشاط */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">نوع المتجر / النشاط <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'متجر قطع غيار', desc: 'بيع قطع جديدة وبديلة' },
              { id: 'تشليح سيارات', desc: 'قطع مستعملة مفحوصة' },
              { id: 'مركز صيانة / ورشة', desc: 'خدمات فحص وتركيب' }
            ].map((act) => {
              const isActive = selectedActivity === act.id;
              return (
                <div 
                  key={act.id} 
                  onClick={() => setSelectedActivity(act.id)}
                  className={`relative p-3 rounded-xl border-[2px] cursor-pointer transition-all ${
                    isActive ? 'border-[#0057FF] bg-blue-50/50' : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <h3 className={`text-[12px] font-black ${isActive ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>{act.id}</h3>
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isActive ? 'bg-[#0057FF] border-[#0057FF]' : 'border-slate-300'}`}>
                      {isActive && <CheckCircle2 className="w-3 h-3 text-white" />}
                    </div>
                  </div>
                  <p className={`text-[10px] font-bold ${isActive ? 'text-[#0057FF]/70' : 'text-slate-400'}`}>{act.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* اسم المتجر والهاتف */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">اسم المتجر الرسمي بالعربية <span className="text-red-500">*</span></label>
            <input type="text" defaultValue="المركز العالمي لقطع الغيار" className="w-full h-[50px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[14px] font-black text-[#0F172A] outline-none text-left" dir="ltr" />
          </div>
          <div className="flex-1">
            <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">هاتف خدمة العملاء للمتجر <span className="text-red-500">*</span></label>
            <input type="text" defaultValue="777 450 890" className="w-full h-[50px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[15px] font-black text-[#0F172A] outline-none text-center" dir="ltr" />
          </div>
        </div>

        {/* نوع قطع الغيار المباعة */}
        <div>
           <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">نوع قطع الغيار المباعة (يمكن اختيار أكثر من نوع) <span className="text-red-500">*</span></label>
           <div className="flex gap-3">
              <label className="flex-1 flex items-center gap-2 p-3 rounded-xl border-[2px] border-[#0057FF] bg-blue-50/30 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#0057FF]" />
                <span className="text-[13px] font-black text-[#0057FF]">أصلي وكالة (OEM)</span>
              </label>
              <label className="flex-1 flex items-center gap-2 p-3 rounded-xl border-[2px] border-[#0057FF] bg-blue-50/30 cursor-pointer">
                <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#0057FF]" />
                <span className="text-[13px] font-black text-[#0057FF]">تجاري / بديل معتمد</span>
              </label>
              <label className="flex-1 flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer">
                <input type="checkbox" className="w-4 h-4 accent-[#0057FF]" />
                <span className="text-[13px] font-black text-[#0F172A]">تشليح / مستعمل</span>
              </label>
           </div>
        </div>

        {/* العلامات التجارية المتخصص بها */}
        <div>
           <label className="block text-[12px] font-extrabold text-[#0F172A] mb-1">العلامات التجارية المتخصص بها متجرك <span className="text-red-500">*</span></label>
           <p className="text-[11px] font-bold text-slate-500 mb-3">يساعد هذا الاختيار في توجيه طلبات التسعير والبحث برقم الشاصي (VIN) لمتجرك مباشرة</p>
           
           <div className="flex flex-wrap gap-2.5">
             {BRANDS.map((brand, idx) => {
               const isSelected = idx < 3; // أول 3 محددين كما في الصورة
               return (
                 <button key={idx} className={`px-4 py-2.5 rounded-lg text-[13px] font-black transition-colors ${
                   isSelected ? 'bg-[#0057FF] text-white' : 'bg-[#F8FAFC] text-[#0F172A] border border-slate-200'
                 }`}>
                   {brand}
                 </button>
               )
             })}
           </div>
        </div>

        {/* رابط المتجر */}
        <div className="relative flex items-center bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden h-[54px]">
           <div className="px-4 border-l border-slate-200 h-full flex items-center bg-slate-50">
               <span className="text-[12px] font-extrabold text-slate-500">رابط المتجر على المنصة:</span>
           </div>
           <input 
              type="text" 
              defaultValue="https://ghyar.ye/stores/al-alamia-parts"
              className="flex-1 bg-transparent px-4 text-[13px] font-bold text-[#0057FF] outline-none text-left"
              dir="ltr"
              readOnly
            />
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