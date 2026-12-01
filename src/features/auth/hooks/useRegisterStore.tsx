'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/user.service';
import {
  useAuthSession,
  SessionStore,
} from '../../../Hooks/UseContext/useAuthSession';
import type { RegisterResponseStore } from '../types/auth';

interface RegisterContextType {
  formDatastore: RegisterResponseStore;
  handleChangestore: (field: keyof RegisterResponseStore, value: unknown) => void;
  executeRegisterstore: () => Promise<boolean>;
  loadingstore: boolean;
  errorstore: string | null;
  successstore: boolean;
}

const RegisterContext = createContext<RegisterContextType | undefined>(undefined);

export const RegisterProvider = ({ children }: { children: React.ReactNode }) => {
  const { user, setAuthSession, updateSessionStore } = useAuthSession();

  const [loadingstore, setloadingstore] = useState(false);
  const [errorstore, seterrorstore] = useState<string | null>(null);
  const [successstore, setsuccessstore] = useState(false);

  const [formDatastore, setformDatastore] = useState<RegisterResponseStore>({
    user_id: user?.id ? Number(user.id) : 0,
    store_name: '',
    slug: '',
    logo_url: '',
    city_id: 1,
    address_text: '',
    latitude: 15.3694,
    longitude: 44.1910,
    whatsapp_number: '',
    is_whatsapp_verified: false,
    is_business_verified: false,
    is_store_verified: false,
    tax_number: '',
    cr_expiry_date: '',
    bank_iban: '',
    trust_score: 5.0,
    commission_rate: 0.05,
    working_hours_json: '',
    delivery_offered: false,
    avg_response_time: 15,
    return_policy_days: 3,
    supported_brands: [],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  });

  // مزامنة user_id تلقائياً فور توفر بيانات المستخدم المسجل في الجلسة
  useEffect(() => {
    if (user?.id) {
      setformDatastore((prev) => ({
        ...prev,
        user_id: user.id as number,
      }));
    }
  }, [user?.id]);

  const handleChangestore = (
    field: keyof RegisterResponseStore,
    value: unknown
  ) => {
    setformDatastore((prev) => ({ ...prev, [field]: value }));
    if (errorstore) seterrorstore(null);
  };

  const executeRegisterstore = async (): Promise<boolean> => {
    const activeUserId = user?.id ?? formDatastore.user_id;

    if (!activeUserId) {
      seterrorstore('تعذر تحديد حساب المالك، يرجى تسجيل الدخول أولاً.');
      return false;
    }

    setloadingstore(true);
    seterrorstore(null);
    setsuccessstore(false);

    try {
      const payload: RegisterResponseStore = {
        ...formDatastore,
        user_id: activeUserId as number,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const response = await authService.registerStore(payload);

      // استخراج كائن المتجر سواء أعادته الخدمة مباشرة أو داخل حقل store
      const createdStore =
        response && typeof response === 'object' && 'store' in response
          ? (response as { store: SessionStore }).store
          : (response as unknown as SessionStore);

      // تحديث الجلسة فوراً بالمتجر الجديد لكي يتعرف عليه RoleGuard ولوحة التاجر
      if (user && createdStore) {
        const currentToken = localStorage.getItem('access_token') || '';
        setAuthSession({
          user,
          token: currentToken,
          store: createdStore,
        });
      } else if (createdStore) {
        updateSessionStore(createdStore);
      }

      setsuccessstore(true);
      return true;
    } catch (err: unknown) {
      seterrorstore(
        err instanceof Error
          ? err.message
          : 'حدث خطأ غير متوقع أثناء حفظ بيانات المتجر.'
      );
      return false;
    } finally {
      setloadingstore(false);
    }
  };

  return (
    <RegisterContext.Provider
      value={{
        formDatastore,
        handleChangestore,
        executeRegisterstore,
        loadingstore,
        errorstore,
        successstore,
      }}
    >
      {children}
    </RegisterContext.Provider>
  );
};

export const useRegisterstore = () => {
  const context = useContext(RegisterContext);
  if (!context) {
    throw new Error('useRegisterstore must be used within a RegisterProvider');
  }
  return context;
};