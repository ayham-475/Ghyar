'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { authService } from '../services/user.service';
import type { LoginRequest } from '../types/auth';
import { useToast } from '../../../Hooks/UseContext/useToast';
import { useAuthSession } from '../../../Hooks/UseContext/useAuthSession';
import {
  AppRole,
  getDefaultHomeRoute,
} from '../permissions';
import {User} from "../types/user"
export const useLogin = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const toast = useToast();
  const { setAuthSession } = useAuthSession();

  const [formData, setFormData] = useState<LoginRequest>({
    phone: '',
    password: '',
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  const handleChange = (field: keyof LoginRequest, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const runLogin = async (phone: string, password: string) => {
    if (loading) return;

    setLoading(true);
    setError(null);
    setSuccess(false);

    if (!phone.trim() || !password) {
      setError('الرجاء إدخال رقم الهاتف وكلمة المرور');
      setLoading(false);
      return;
    }

    try {
      const response = await authService.login({
        phone: phone.trim(),
        password,
      });
type AuthenticatedRole = Exclude<AppRole, 'guest'>;

    const rawUser = response.user as typeof response.user & {
      user_Role?: AuthenticatedRole;
      user_role?: AuthenticatedRole;
    };

    const resolvedRole: AuthenticatedRole =
      rawUser.user_role || rawUser.user_Role || 'customer';

    // 1. حفظ الجلسة المركزية وتحديث الكوكيز وإشعار جميع مكونات التطبيق فوراً
    setAuthSession({
      user: {
        ...rawUser,
        id: Number(rawUser.id) || rawUser.id,
        user_role: resolvedRole,
      } as Parameters<typeof setAuthSession>[0]['user'],
      token: response.token,
      store: (response as any).store ?? null,
      workshop: (response as any).workshop ?? null,
      staffRole: (response as any).staffRole ?? 'owner',
    });
      setSuccess(true);
      toast.showHideToast('تم تسجيل الدخول بنجاح');

      // 2. تحديد وجهة التوجيه الذكية حسب الدور أو رابط العودة (?redirect=...)
      const defaultRoute = getDefaultHomeRoute(resolvedRole, {
        hasStoreProfile:
          resolvedRole === 'seller' ? Boolean((response as any).store) : undefined,
        hasWorkshopProfile:
          resolvedRole === 'workshop'
            ? Boolean((response as any).workshop)
            : undefined,
      });

      const requestedRedirect = searchParams.get('redirect');
      const isSafeRedirect =
        requestedRedirect &&
        requestedRedirect.startsWith('/') &&
        !requestedRedirect.startsWith('//') &&
        requestedRedirect !== '/login' &&
        requestedRedirect !== '/register';

      const targetPath = isSafeRedirect ? requestedRedirect : defaultRoute;

      setTimeout(() => {
        router.replace(targetPath);
      }, 600);
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : 'فشل الاتصال بالخادم. تأكد من صحة البيانات أو تشغيل الخادم.';

      setError(message);
      setFormData((prev) => ({ ...prev, password: '' }));
    } finally {
      setLoading(false);
    }
  };

  const executeLogin = (e: React.FormEvent) => {
    e.preventDefault();
    return runLogin(formData.phone, formData.password);
  };

  const quickLogin = (phone: string, password: string) => {
    setFormData({ phone, password });
    return runLogin(phone, password);
  };

  return {
    formData,
    handleChange,
    executeLogin,
    quickLogin,
    loading,
    error,
    success,
  };
};
