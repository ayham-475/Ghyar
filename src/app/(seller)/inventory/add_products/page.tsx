'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Save, ShieldAlert } from 'lucide-react';
import { AddProductStepper } from '../../../../features/inventory/AddProduct/AddProductStepper';
import { BasicInfoSection } from '../../../../features/inventory/AddProduct/BasicInfoSection';
import { InventoryPricingSection } from '../../../../features/inventory/AddProduct/InventoryPricingSection';
import { CompatibilityImagesSection } from '../../../../features/inventory/AddProduct/CompatibilityImagesSection';
import { FinalStepCatalogPreview } from '../../../../features/inventory/AddProduct/FinalStepCatalogPreview';

export default function AddProductPage() {
  const [currentStep, setCurrentStep] = useState(1);
  
  // محاكاة نظام الصلاحيات (Role-Based Access)
  // Owner: يرى كل شيء (بما في ذلك سعر التكلفة والأرباح)
  // Staff (أمين المستودع): لا يرى قسم التسعير لحماية أسرار العمل
  const [userRole, setUserRole] = useState<'owner' | 'staff'>('owner');

  const handleNext = () => {
    if (currentStep === 1) setCurrentStep(2);
  };

  const handlePrev = () => {
    if (currentStep === 2) setCurrentStep(1);
  };

  const handleSubmit = () => {
    alert('تم حفظ واعتماد الصنف بنجاح! سيتم تحديث جدول seller_inventory.');
  };

  return (
    <div className="space-y-4 max-w-[1300px] mx-auto pb-6 relative" dir="rtl">
      
      {/* 🟢 محاكاة تغيير الصلاحيات (لغرض التجربة للمبرمج) */}
      <div className="absolute -top-12 left-0 flex items-center gap-2 bg-slate-100 p-1.5 rounded-lg border border-slate-200">
        <span className="text-[10px] font-black text-slate-500 px-2">محاكاة الصلاحية:</span>
        <button onClick={() => setUserRole('owner')} className={`px-3 py-1 text-[11px] font-black rounded-md transition-colors ${userRole === 'owner' ? 'bg-[#0F172A] text-white' : 'bg-transparent text-slate-500'}`}>مالك المتجر</button>
        <button onClick={() => setUserRole('staff')} className={`px-3 py-1 text-[11px] font-black rounded-md transition-colors ${userRole === 'staff' ? 'bg-[#0057FF] text-white' : 'bg-transparent text-slate-500'}`}>أمين المستودع</button>
      </div>

      {/* نقاط الزوايا الزرقاء (تصميمية) */}
      <div className="absolute -top-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>
      <div className="absolute -top-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>
      <div className="absolute -bottom-1.5 -left-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>
      <div className="absolute -bottom-1.5 -right-1.5 w-3 h-3 bg-white border-2 border-blue-500 rounded-full"></div>

      <AddProductStepper currentStep={currentStep} />

      <div className="min-h-[400px]">
        {/* الخطوة 1: الكتالوج والبيانات الأساسية */}
        {currentStep === 1 && (
          <div className="animate-in fade-in duration-300">
            <div className="flex flex-col lg:flex-row gap-4 mb-4">
              {/* قسم الكتالوج والبيانات تم دمجهما لمنع العشوائية */}
              <BasicInfoSection />
              
              {/* قسم التسعير (مخفي عن أمين المستودع بناءً على الصلاحية) */}
              {userRole === 'owner' ? (
                <InventoryPricingSection />
              ) : (
                <div className="bg-slate-50 rounded-2xl border border-slate-200 p-6 w-[400px] flex flex-col items-center justify-center text-center">
                  <ShieldAlert className="w-10 h-10 text-slate-400 mb-3" />
                  <p className="text-[13px] font-black text-[#0F172A] mb-1">صلاحية مقيدة</p>
                  <p className="text-[11px] font-bold text-slate-500">البيانات المالية (التكلفة والأرباح) متاحة فقط لمالك المتجر.</p>
                </div>
              )}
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
                   التالي: المعاينة وطباعة الملصق
                   <ArrowLeft className="w-4 h-4" strokeWidth={3} />
                 </button>
               </div>
            </div>
          </div>
        )}

        {/* الخطوة 2: المعاينة والباركود والاعتماد */}
        {currentStep === 2 && (
          <div className="animate-in fade-in duration-300">
            <FinalStepCatalogPreview onSubmit={handleSubmit} />
            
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