'use client';

import React, { createContext, useContext, useState } from 'react';
import { authService } from '../services/user.service';
import type { RegisterResponseStore } from '../types/auth';

interface RegisterContextType {
  formDatastore: RegisterResponseStore;
  handleChangestore: (field: keyof RegisterResponseStore, value: any) => void;
  executeRegisterstore: () => Promise<boolean>;
  loadingstore: boolean;
  errorstore: string | null;
  successstore: boolean;
}

const RegisterContext = createContext<RegisterContextType | undefined>(undefined);

export const RegisterProvider = ({ children }: { children: React.ReactNode }) => {
  const [loadingstore, setloadingstore] = useState(false);
  const [errorstore, seterrorstore] = useState<string | null>(null);
  const [successstore, setsuccessstore] = useState(false);

  const [formDatastore, setformDatastore] = useState<RegisterResponseStore>({
    user_id: 1, 
    store_name: '',
    slug: '',
    logo_url: '',
    city_id: 1,
    address_text: '',
    latitude: 15.3694,
    longitude: 44.1910,
    whatsapp_number: "",
    is_whatsapp_verified: false,
    is_business_verified: false,
    is_store_verified: false,
    tax_number: "",
    cr_expiry_date: "",
    bank_iban: "",
    trust_score: 5.0,
    commission_rate: 0.05,
    working_hours_json: "",
    delivery_offered: false,
    avg_response_time: 15,
    return_policy_days: 3,
    supported_brands: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  const handleChangestore = (field: keyof RegisterResponseStore, value: any) => {
    setformDatastore((prev) => ({ ...prev, [field]: value }));
    if (errorstore) seterrorstore(null); 
  };

  const executeRegisterstore = async (): Promise<boolean> => {
  console.log("Executing store registration with data:", formDatastore);
    setloadingstore(true);
    seterrorstore(null);
    setsuccessstore(false);

    try {
      await authService.registerStore(formDatastore);
      setsuccessstore(true);
      return true;
    } catch (err: any) {
      seterrorstore(err.message || "حدث خطأ غير متوقع أثناء حفظ بيانات المتجر.");
      return false;
    } finally {
      setloadingstore(false);
    }
  };  

  return (
    <RegisterContext.Provider value={{ formDatastore, handleChangestore, executeRegisterstore, loadingstore, errorstore, successstore }}>
      {children}
    </RegisterContext.Provider>
  );
};

export const useRegisterstore = () => {
  const context = useContext(RegisterContext);
  if (!context) {
    throw new Error("useRegisterstore must be used within a RegisterProvider");
  }
  return context;
};