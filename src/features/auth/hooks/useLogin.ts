import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '../services/user.service';
import type { LoginRequest } from '../types/auth';

export const useLogin = () => {
  const router = useRouter();
  
  const [formData, setFormData] = useState<LoginRequest>({ phone: '', password: '' });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false); // حالة النجاح الجديدة

  const handleChange = (field: keyof LoginRequest, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError(null);
  };

  const executeLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    if (!formData.phone || !formData.password) {
      setError('الرجاء إدخال رقم الهاتف وكلمة المرور');
      setLoading(false);
      return;
    }

    
    try {
      const response = await authService.login(formData);
      localStorage.setItem('access_token', response.token);
      
      // إعطاء تغذية راجعة بنجاح العملية
      setSuccess(true);
      
      // تأخير التوجيه لثانية واحدة حتى يرى المستخدم رسالة النجاح
      setTimeout(() => {
        router.push('/'); // عدل المسار إلى لوحة التحكم الخاصة بك
      }, 1000);

    } catch (err: any) {
      // طباعة الخطأ للمطور في الـ Console لتعرف أين المشكلة بالضبط
      console.error("🔥 خطأ في تسجيل الدخول:", err);
      
      // عرض الخطأ الفعلي للمستخدم أو رسالة افتراضية
      setError(err.message || 'فشل الاتصال بالخادم. تأكد من صحة البيانات أو تشغيل الخادم.');
      setFormData(prev => ({ ...prev, password: '' }));
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, executeLogin, loading, error, success };
};
// داخل الدالة executeLogin...
