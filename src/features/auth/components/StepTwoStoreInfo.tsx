import React, { useState, useRef, useEffect } from 'react';
import { CheckCircle2, Upload, MessageCircle, ShieldCheck, ChevronDown, X, Check } from 'lucide-react';
import { useRegister } from '../hooks/useRegister';

interface StepProps {
  onNext: () => void;
  onPrev: () => void;
}

export const StepTwoStoreInfo = ({ onNext, onPrev }: StepProps) => {
  // استدعاء الخطاف المخصص (Custom Hook)
  const { formData, handleChange } = useRegister();
  
  // حالة واجهة المستخدم المحلية
  const [storeType, setStoreType] = useState('متجر قطع غيار');
  const [isWhatsappVerified, setIsWhatsappVerified] = useState(false);
  
  // حالات القائمة المنسدلة للعلامات التجارية
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const AVAILABLE_BRANDS = [
    'تويوتا Toyota', 'لكزس Lexus', 'هيونداي Hyundai', 'كيا Kia',
    'نيسان Nissan', 'ميتسوبيشي Mitsubishi', 'مرسيدس Mercedes', 'فورد Ford',
    'بي إم دبليو BMW', 'شيفروليه Chevrolet', 'هوندا Honda', 'مازدا Mazda'
  ];

  // إغلاق القائمة عند النقر خارجها
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // معالجة اختيار العلامات التجارية وتحديث formData
  const toggleBrand = (brand: string) => {
    // التأكد من أن supported_brands هي مصفوفة (في حال كانت غير معرفة مسبقاً)
    const currentBrands = Array.isArray(formData.supported_brands) ? formData.supported_brands : [];
    
    let newBrands;
    if (currentBrands.includes(brand)) {
      newBrands = currentBrands.filter((b: string) => b !== brand);
    } else {
      newBrands = [...currentBrands, brand];
    }
    handleChange('supported_brands', newBrands);
  };

  const removeBrand = (e: React.MouseEvent, brand: string) => {
    e.stopPropagation();
    const currentBrands = Array.isArray(formData.supported_brands) ? formData.supported_brands : [];
    handleChange('supported_brands', currentBrands.filter((b: string) => b !== brand));
  };
  
  // معالجة اختيار نوع النشاط
  const handleStoreTypeChange = (id: string) => {
    setStoreType(id);
    // يمكنك حفظ نوع النشاط في formData إذا كان موجوداً في هيكل قاعدة البيانات الخاصة بك
    // handleChange('business_type', id); 
  };

  // معالجة حدث الانتقال للخطوة التالية
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onNext();
  };

  // تأمين المصفوفة من أجل الريندر
  const selectedBrands = Array.isArray(formData.supported_brands) ? formData.supported_brands : [];

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-6">
        <h1 className="text-[22px] font-black text-[#0F172A] mb-2">معلومات المتجر والتخصص</h1>
        <p className="text-[13px] font-bold text-slate-500">أدخل تفاصيل الكيان التجاري والعلامات التي تتخصص ببيعها</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* نوع المنشأة التجارية */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">نوع النشاط التجاري <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-3 gap-3">
            {[
              { id: 'متجر قطع غيار', desc: 'بيع قطع جديدة وبديلة' },
              { id: 'تشليح سيارات', desc: 'قطع مستعملة مفحوصة' },
              { id: 'موزع جملة', desc: 'بيع كميات كبيرة' }
            ].map((act) => {
              const isActive = storeType === act.id;
              return (
                <div 
                  key={act.id} 
                  onClick={() => handleStoreTypeChange(act.id)}
                  className={`relative p-3 rounded-xl border-[2px] cursor-pointer transition-all ${
                    isActive ? 'border-[#0057FF] bg-blue-50/50 shadow-[0_0_0_4px_rgba(0,87,255,0.1)]' : 'border-slate-200 bg-white hover:border-slate-300'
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

        {/* الشعار واسم المنشأة */}
        <div className="flex gap-4 items-center bg-[#F8FAFC] p-3 rounded-xl border border-slate-200">
           <div className="w-16 h-16 rounded-full bg-white border-2 border-dashed border-blue-300 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition-colors shrink-0">
             <Upload className="w-5 h-5 text-blue-500 mb-1" />
             <span className="text-[9px] font-black text-blue-600">شعار المتجر</span>
           </div>
           <div className="flex-1">
             <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">
               اسم المتجر الرسمي (يظهر للعملاء) <span className="text-red-500">*</span>
             </label>
             <input 
               type="text" 
               required
               value={formData.store_name || ''}
               onChange={(e) => handleChange('store_name', e.target.value)}
               placeholder="مثال: المركز العالمي لقطع الغيار" 
               className="w-full h-[46px] px-4 bg-white border border-slate-200 rounded-lg text-[14px] font-black text-[#0F172A] outline-none focus:border-[#0057FF] transition-colors" 
             />
           </div>
        </div>

        {/* واتساب خدمة العملاء */}
        <div>
           <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">رقم واتساب المتجر لخدمة العملاء <span className="text-red-500">*</span></label>
           <div className="flex gap-2">
             <div className="flex-1 relative flex items-center bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden h-[50px] focus-within:border-[#0057FF] transition-colors">
               <input 
                 type="tel" 
                 required
                 pattern="[0-9]*"
                 value={formData.whatsapp_number || ''}
                 onChange={(e) => handleChange('whatsapp_number', e.target.value)}
                 placeholder="7XX XXX XXX" 
                 className="flex-1 bg-transparent px-4 pl-10 text-[15px] font-black text-[#0F172A] outline-none text-left" 
                 dir="ltr" 
               />
               <MessageCircle className="absolute left-4 top-3.5 w-5 h-5 text-green-500" />
             </div>
             <button 
               type="button"
               onClick={() => {
                 setIsWhatsappVerified(true);
                 handleChange('is_whatsapp_verified', true);
               }}
               className={`px-4 rounded-xl text-[12px] font-black transition-colors cursor-pointer ${
                 isWhatsappVerified ? 'bg-green-100 text-green-700 border border-green-200' : 'bg-slate-800 text-white hover:bg-slate-700'
               }`}
             >
               {isWhatsappVerified ? <span className="flex items-center gap-1"><ShieldCheck className="w-4 h-4"/> تم التوثيق</span> : 'تأكيد الرقم'}
             </button>
           </div>
        </div>

        <div className="h-px w-full bg-slate-200 my-6"></div>

        {/* نوع قطع الغيار (يُفضل حفظه في formData إذا كان يدعمه الباك اند) */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-3">نوع قطع الغيار المباعة (يمكن اختيار أكثر من نوع) <span className="text-red-500">*</span></label>
          <div className="flex gap-3">
            <label className="flex-1 flex items-center gap-2 p-3 rounded-xl border-[2px] border-[#0057FF] bg-blue-50/30 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#0057FF]" />
              <span className="text-[12px] font-black text-[#0057FF]">أصلي وكالة (OEM)</span>
            </label>
            <label className="flex-1 flex items-center gap-2 p-3 rounded-xl border-[2px] border-[#0057FF] bg-blue-50/30 cursor-pointer">
              <input type="checkbox" defaultChecked className="w-4 h-4 accent-[#0057FF]" />
              <span className="text-[12px] font-black text-[#0057FF]">تجاري / بديل معتمد</span>
            </label>
            <label className="flex-1 flex items-center gap-2 p-3 rounded-xl border border-slate-200 bg-white cursor-pointer hover:border-blue-300 transition-colors">
              <input type="checkbox" className="w-4 h-4 accent-[#0057FF]" />
              <span className="text-[12px] font-black text-[#0F172A]">مستعمل (تشليح)</span>
            </label>
          </div>
        </div>

        {/* القائمة المنسدلة للعلامات التجارية المربوطة بـ formData */}
        <div ref={dropdownRef} className="relative">
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-1">العلامات التجارية التي يوفرها متجرك <span className="text-red-500">*</span></label>
          <p className="text-[11px] font-bold text-slate-500 mb-3">توجيه طلبات التسعير (RFQ) يعتمد على هذه العلامات.</p>
          
          <div 
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className={`min-h-[54px] w-full bg-[#F8FAFC] border ${isDropdownOpen ? 'border-[#0057FF] ring-2 ring-blue-500/20' : 'border-slate-200'} rounded-xl p-2.5 flex items-center justify-between cursor-pointer transition-all`}
          >
            <div className="flex flex-wrap gap-2 flex-1">
              {selectedBrands.length > 0 ? (
                selectedBrands.map((brand: string, idx: number) => (
                  <span key={idx} className="flex items-center gap-1.5 bg-blue-100 text-[#0057FF] px-2.5 py-1 rounded-md text-[11px] font-black">
                    {brand}
                    <X 
                      className="w-3 h-3 cursor-pointer hover:text-red-500 transition-colors" 
                      onClick={(e) => removeBrand(e, brand)}
                    />
                  </span>
                ))
              ) : (
                <span className="text-[13px] font-bold text-slate-400 px-2">اختر العلامات التجارية...</span>
              )}
            </div>
            <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
          </div>

          {isDropdownOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 max-h-[220px] overflow-y-auto animate-in fade-in slide-in-from-top-2">
              <div className="p-2 space-y-1">
                {AVAILABLE_BRANDS.map((brand, idx) => {
                  const isSelected = selectedBrands.includes(brand);
                  return (
                    <label key={idx} className="flex items-center gap-3 p-2.5 hover:bg-slate-50 rounded-lg cursor-pointer transition-colors" onClick={() => toggleBrand(brand)}>
                      <div className={`w-5 h-5 rounded border flex items-center justify-center ${isSelected ? 'bg-[#0057FF] border-[#0057FF]' : 'border-slate-300 bg-white'}`}>
                        {isSelected && <Check className="w-3.5 h-3.5 text-white" strokeWidth={3} />}
                      </div>
                      <span className={`text-[13px] font-black ${isSelected ? 'text-[#0057FF]' : 'text-[#0F172A]'}`}>{brand}</span>
                    </label>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* سياسة الإرجاع */}
        <div>
          <label className="block text-[12px] font-extrabold text-[#0F172A] mb-2">سياسة الإرجاع والاستبدال المعتمدة لديك <span className="text-red-500">*</span></label>
          <select 
            required
            value={formData.return_policy_days || '3'}
            onChange={(e) => handleChange('return_policy_days', parseInt(e.target.value))}
            className="w-full h-[50px] px-4 bg-[#F8FAFC] border border-slate-200 rounded-xl text-[14px] font-black text-[#0F172A] outline-none cursor-pointer focus:border-[#0057FF] transition-colors"
          >
            <option value="3">استرجاع خلال 3 أيام (مستحسن)</option>
            <option value="7">استرجاع خلال 7 أيام</option>
            <option value="14">استرجاع خلال 14 يوماً</option>
            <option value="0">لا أقبل الاسترجاع (يقلل ثقة العملاء ومبيعاتك)</option>
          </select>
        </div>

        {/* رابط المتجر الديناميكي */}
        <div className="relative flex items-center bg-[#F8FAFC] border border-slate-200 rounded-xl overflow-hidden h-[50px]">
            <div className="px-3 border-l border-slate-200 h-full flex items-center bg-slate-50">
                <span className="text-[11px] font-extrabold text-slate-500">رابط متجرك:</span>
            </div>
            <input 
              type="text" 
              value={`ghyar.ye/stores/${formData.store_name ? formData.store_name.replace(/\s+/g, '-').toLowerCase() : 'your-store'}`}
              className="flex-1 bg-transparent px-3 text-[13px] font-bold text-[#0057FF] outline-none text-left"
              dir="ltr"
              readOnly
            />
        </div>

        {/* أزرار التنقل (يجب أن يكون زر التالي من نوع submit) */}
        <div className="flex gap-3 mt-8">
          <button 
            type="submit" 
            className="flex-[2] bg-[#0057FF] hover:bg-blue-700 text-white h-[54px] rounded-xl text-[15px] font-black transition-colors shadow-md shadow-blue-500/20 active:scale-[0.98] cursor-pointer"
          >
            التالي: إعدادات التوصيل
          </button>
          <button 
            type="button"
            onClick={onPrev} 
            className="flex-1 bg-[#F1F5F9] hover:bg-slate-200 text-[#0F172A] h-[54px] rounded-xl text-[15px] font-black transition-colors cursor-pointer"
          >
            السابق
          </button>
        </div>

      </form>
    </div>
  );
};