'use client';

import React, { useEffect, useState } from 'react';
import { useAuthSession } from '../../../Hooks/UseContext/useAuthSession';
import {
  RfqCompactHeader,
  RfqWizardStep,
} from '../../../features/rfq/components/RfqCompactHeader';
import { RfqInputFormStep } from '../../../features/rfq/components/RfqInputFormStep';
import { RfqReviewStep } from '../../../features/rfq/components/RfqReviewStep';
import { RfqSubmittedModal } from '../../../features/rfq/components/RfqSubmittedModal';
import {
  CUSTOMER_SAVED_VEHICLES,
  RequestedPartCondition,
  RfqPartDraftItem,
  RfqUploadedPhoto,
  RfqUrgencyLevel,
  VehicleInputSource,
  WORKSHOP_SAVED_VEHICLES,
  YEMEN_RFQ_CITIES,
} from '../../../features/rfq/uiData';

export default function CustomPartRequestPage() {
  const { user, workshop, role } = useAuthSession();

  // اكتشاف تلقائي لهوية الحساب بدون أي أزرار تبديل
  const isWorkshop = role === 'workshop';
  const savedVehicles = isWorkshop
    ? WORKSHOP_SAVED_VEHICLES
    : CUSTOMER_SAVED_VEHICLES;

  const [currentStep, setCurrentStep] = useState<RfqWizardStep>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // بيانات المركبة
  const [vehicleSource, setVehicleSource] =
    useState<VehicleInputSource>('garage');
  const [selectedSavedId, setSelectedSavedId] = useState<string>(
    savedVehicles[0].id
  );
  const [brand, setBrand] = useState('تويوتا Toyota');
  const [model, setModel] = useState('كورولا');
  const [year, setYear] = useState('2018');
  const [engine, setEngine] = useState('');
  const [vinNumber, setVinNumber] = useState<string>(savedVehicles[0].vin);

  // تحديث المركبة الافتراضية تلقائياً عند تحميل الجلسة
  useEffect(() => {
    const list = isWorkshop ? WORKSHOP_SAVED_VEHICLES : CUSTOMER_SAVED_VEHICLES;
    setSelectedSavedId(list[0].id);
    setVinNumber(list[0].vin);
  }, [isWorkshop]);

  // بيانات القطع المطلوبة
  const [items, setItems] = useState<RfqPartDraftItem[]>([
    {
      id: 'item-1',
      partName: '',
      partNumber: '',
      quantity: 1,
      notes: '',
    },
  ]);

  // الحالة والموقع والصور
  const [condition, setCondition] =
    useState<RequestedPartCondition>('new_original');
  const [urgency, setUrgency] = useState<RfqUrgencyLevel>('normal');
  const [cityId, setCityId] = useState('sanaa');
  const [district, setDistrict] = useState(YEMEN_RFQ_CITIES[0].districts[0]);
  const [photos, setPhotos] = useState<RfqUploadedPhoto[]>([]);

  // نافذة التأكيد
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);

  const handleAddItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `item-${Date.now()}`,
        partName: '',
        partNumber: '',
        quantity: 1,
        notes: '',
      },
    ]);
  };

  const handleRemoveItem = (id: string) => {
    setItems((prev) => prev.filter((it) => it.id !== id));
  };

  const handleUpdateItem = (id: string, patch: Partial<RfqPartDraftItem>) => {
    setItems((prev) =>
      prev.map((it) => (it.id === id ? { ...it, ...patch } : it))
    );
  };

  const handleAddPhotos = (files: FileList | null) => {
    if (!files) return;
    const slots = 5 - photos.length;
    const mapped: RfqUploadedPhoto[] = Array.from(files)
      .slice(0, slots)
      .map((file, idx) => ({
        id: `photo-${Date.now()}-${idx}`,
        name: file.name,
        previewUrl: URL.createObjectURL(file),
      }));
    setPhotos((prev) => [...prev, ...mapped]);
  };

  const handleRemovePhoto = (id: string) => {
    setPhotos((prev) => prev.filter((p) => p.id !== id));
  };

  // التحقق من اكتمال الواجهة الأولى قبل الانتقال للواجهة الثانية
  const validateStep1 = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (isWorkshop && vinNumber.trim().length < 17) {
      nextErrors.vinNumber = 'رقم الهيكل (17 خانة) إلزامي لطلبات الورش لضمان التوافق';
    }

    items.forEach((it) => {
      if (!it.partName.trim()) {
        nextErrors[`partName_${it.id}`] = 'يرجى إدخال اسم القطعة المطلوبة';
      }
    });

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleProceedToReview = () => {
    if (!validateStep1()) return;
    setCurrentStep(2);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBackToEdit = () => {
    setCurrentStep(1);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const vehicleSummary =
    vehicleSource === 'garage'
      ? savedVehicles.find((v) => v.id === selectedSavedId)?.title ?? ''
      : `${brand} ${model} ${year}${engine ? ` (${engine})` : ''}`;

  const requesterName = isWorkshop
    ? workshop?.workshop_name || user?.full_name || 'ورشة معتمدة'
    : user?.full_name || 'عميل غيار';

  const matchedStoresCount =
    YEMEN_RFQ_CITIES.find((c) => c.id === cityId)?.matchedStores ?? 12;

  return (
    <div dir="rtl" className="min-h-screen bg-[#F8FAFC] flex flex-col">
      {/* الترويسة المدمجة: العنوان + الخطوتان فقط */}
      <RfqCompactHeader isWorkshop={isWorkshop} currentStep={currentStep} />

      <main className="flex-1 max-w-[960px] w-full mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {currentStep === 1 ? (
          <RfqInputFormStep
            isWorkshop={isWorkshop}
            savedVehicles={savedVehicles}
            vehicleSource={vehicleSource}
            onVehicleSourceChange={setVehicleSource}
            selectedSavedId={selectedSavedId}
            onSelectSavedId={setSelectedSavedId}
            brand={brand}
            onBrandChange={setBrand}
            model={model}
            onModelChange={setModel}
            year={year}
            onYearChange={setYear}
            engine={engine}
            onEngineChange={setEngine}
            vinNumber={vinNumber}
            onVinChange={setVinNumber}
            items={items}
            onAddItem={handleAddItem}
            onRemoveItem={handleRemoveItem}
            onUpdateItem={handleUpdateItem}
            condition={condition}
            onConditionChange={setCondition}
            urgency={urgency}
            onUrgencyChange={setUrgency}
            cityId={cityId}
            onCityChange={setCityId}
            district={district}
            onDistrictChange={setDistrict}
            photos={photos}
            onAddPhotos={handleAddPhotos}
            onRemovePhoto={handleRemovePhoto}
            errors={errors}
            onProceedToReview={handleProceedToReview}
          />
        ) : (
          <RfqReviewStep
            isWorkshop={isWorkshop}
            requesterName={requesterName}
            vehicleSummary={vehicleSummary}
            vinNumber={vinNumber}
            items={items}
            condition={condition}
            urgency={urgency}
            cityId={cityId}
            district={district}
            photos={photos}
            onBackToEdit={handleBackToEdit}
            onConfirmSubmit={() => setIsSuccessOpen(true)}
          />
        )}
      </main>

      <RfqSubmittedModal
        isOpen={isSuccessOpen}
        onClose={() => {
          setIsSuccessOpen(false);
          setCurrentStep(1);
        }}
        rfqCode="RFQ-2026-4918"
        matchedStoresCount={matchedStoresCount}
        itemsCount={items.length}
      />
    </div>
  );
}