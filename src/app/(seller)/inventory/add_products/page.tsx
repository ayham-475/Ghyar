'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Save, CheckCircle } from 'lucide-react';
import { AddProductStepper } from '../../../../features/inventory/AddProduct/AddProductStepper';
import { BasicInfoSection } from '../../../../features/inventory/AddProduct/BasicInfoSection';
import { InventoryPricingSection } from '../../../../features/inventory/AddProduct/InventoryPricingSection';
import { CompatibilityImagesSection } from '../../../../features/inventory/AddProduct/CompatibilityImagesSection';

// المكون الجديد المدمج
import { FinalStepCatalogPreview } from '../../../../features/inventory/AddProduct/FinalStepCatalogPreview';

export default function AddProductPage() {
  const [currentStep, setCurrentStep] = useState(1);

  const handleNext = () => {
    if (currentStep === 1) setCurrentStep(2);
  };

  const handlePrev = () => {
    if (currentStep === 2) setCurrentStep(1);
  };

  const handleSubmit = () => {
    // إجراء الحفظ في قاعدة البيانات هنا
    alert('تم حفظ واعتماد الصنف بنجاح!');
  };

  return (
    <div className="space-y-4 max-w-[1300px] mx-auto pb-6" dir="rtl">
      
      

        
        {/* نقاط الزوايا الزرقاء */}
        <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>
        <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>
        <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>
        <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>

        <AddProductStepper currentStep={currentStep} />

        <div className="min-h-[400px]">
          {/* الخطوة 1: البيانات الأساسية */}
          {currentStep === 1 && (
            <div className="animate-in fade-in duration-300">
              <div className="flex flex-col lg:flex-row gap-4 mb-4">
                <BasicInfoSection />
                <InventoryPricingSection />
              </div>
              <CompatibilityImagesSection />
              
              {/* أزرار التحكم للخطوة 1 */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-slate-200">
                 <button type="button" className="px-6 py-2.5 bg-white border border-slate-200 text-slate-500 rounded-xl text-[13px] font-black hover:bg-slate-50 transition-colors cursor-pointer">
                   إلغاء
                 </button>
                 <div className="flex items-center gap-3">
                   <button type="button" className="flex items-center gap-2 px-6 py-2.5 bg-[#F8FAFC] border border-slate-200 text-slate-600 rounded-xl text-[13px] font-black hover:bg-slate-100 transition-colors cursor-pointer">
                     <Save className="w-4 h-4" />
                     حفظ كمسودة
                   </button>
                   <button 
                     type="button"
                     onClick={handleNext}
                     className="flex items-center gap-2 px-8 py-2.5 bg-[#0057FF] text-white rounded-xl text-[14px] font-black hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/20 cursor-pointer"
                   >
                     التالي: المعاينة واختيار الصورة
                     <ArrowLeft className="w-4 h-4" strokeWidth={3} />
                   </button>
                 </div>
              </div>
            </div>
          )}

          {/* الخطوة 2 (الأخيرة): الكتالوج، المعاينة، الباركود والاعتماد */}
          {currentStep === 2 && (
            <div className="animate-in fade-in duration-300">
              <FinalStepCatalogPreview onSubmit={handleSubmit} />
              
              {/* زر العودة للخطوة 1 (موجود أسفل الكتالوج في حالة أراد التعديل) */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                 <button 
                   type="button" 
                   onClick={handlePrev}
                   className="flex items-center gap-2 px-6 py-2.5 bg-white border border-slate-300 text-slate-700 rounded-xl text-[13px] font-black hover:bg-slate-50 transition-colors cursor-pointer"
                 >
                   <ArrowRight className="w-4 h-4" />
                   عودة لتعديل البيانات
                 </button>
              </div>
            </div>
          )}
        </div>

      </div>
  );
}