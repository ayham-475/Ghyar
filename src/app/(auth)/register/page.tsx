'use client';

import React, { useState } from 'react';
import { RegistrationStepper } from '../../../features/auth/components/RegistrationStepper';
import { StepOneDetails } from '../../../features/auth/components/StepOneDetails';
import { StepTwoStoreInfo } from '../../../features/auth/components/StepTwoStoreInfo';
import { StepThreeDelivery } from '../../../features/auth/components/StepThreeDelivery';
import { StepFourDocuments } from '../../../features/auth/components/StepFourDocuments';
import { SuccessScreen } from '../../../features/auth/components/SuccessScreen';
import { RegisterProvider } from '../../../features/auth/hooks/useRegisterStore';

type AccountRole = 'customer' | 'store' | 'workshop';

// ==========================================
// 1. مكون إدارة الخطوات والواجهة
// ==========================================
function RegistrationWizardContent() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedRole, setSelectedRole] = useState<AccountRole>('customer');
  const [isCompleted, setIsCompleted] = useState(false);

  const handleNext = (role?: AccountRole) => {
    if (role) setSelectedRole(role);
    if (currentStep < 4) setCurrentStep((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const handleCompleteRegistration = () => {
    setIsCompleted(true);
  };

  return (
    <div
      className={`w-full ${
        isCompleted ? 'max-w-[500px]' : 'max-w-[600px]'
      } bg-white rounded-[24px] border border-slate-200 shadow-xl p-8 sm:p-10 relative overflow-hidden transition-all duration-500`}
    >
      {!isCompleted ? (
        <>
          {/* إخفاء شريط الخطوات الأربع للعميل الفرد حتى لا يشعر بطول التسجيل */}
          {selectedRole !== 'customer' && (
            <RegistrationStepper currentStep={currentStep} />
          )}

          {/* عرض المكون بناءً على الخطوة الحالية */}
          <div className={selectedRole !== 'customer' ? 'mt-8' : ''}>
            {currentStep === 1 && (
              <StepOneDetails
                onNext={handleNext}
                onPrev={handlePrev}
                onRoleChange={setSelectedRole}
                onComplete={handleCompleteRegistration}
              />
            )}
            {currentStep === 2 && (
              <StepTwoStoreInfo onNext={() => handleNext()} onPrev={handlePrev} />
            )}
            {currentStep === 3 && (
              <StepThreeDelivery onNext={() => handleNext()} onPrev={handlePrev} />
            )}
            {currentStep === 4 && (
              <StepFourDocuments
                onComplete={handleCompleteRegistration}
                onPrev={handlePrev}
              />
            )}
          </div>
        </>
      ) : (
        /* واجهة النجاح النهائية */
        <SuccessScreen />
      )}
    </div>
  );
}

// ==========================================
// 2. الصفحة الرئيسية (المُصدَّرة)
// ==========================================
export default function SellerRegistrationPage() {
  return (
    <div
      className="min-h-screen bg-[#F4F7FB] flex items-center justify-center p-4 py-10"
      dir="rtl"
    >
      <RegisterProvider>
        <RegistrationWizardContent />
      </RegisterProvider>
    </div>
  );
}