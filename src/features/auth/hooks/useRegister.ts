import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '../services/user.service';
import type { RegisterRequest } from '../types/auth';

export const useRegister = () => {
  const router = useRouter();
  
  // 1. تهيئة الحالة الافتراضية مطابقة للتصميم
  const [formData, setFormData] = useState<RegisterRequest>({
    user_type: 'customer', // الافتراضي: أنا مشتري
    full_name: '',
    user_Role: 'customer',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
    city: 'صنعاء (أمانة العاصمة)', // القيمة الافتراضية كما في التصميم
    terms_accepted: false,
  });

  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<boolean>(false);

  // 2. دالة تحديث الحقول
  const handleChange = (field: keyof RegisterRequest, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (error) setError(null); // إخفاء الخطأ عند بدء التصحيح
  };

  // 3. دالة تنفيذ التسجيل
  const executeRegister = async (e: React.FormEvent) => {
    alert(formData.email)
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(false);

    // --- طبقة الحماية والتحقق (Validation) ---
    if (!formData.full_name || !formData.phone || !formData.password || !formData.city) {
      setError("الرجاء تعبئة جميع الحقول المطلوبة.");
      setLoading(false);
      return;
    }
    
    if (formData.password !== formData.password_confirmation) {
      setError("كلمات المرور غير متطابقة، يرجى التأكد منها.");
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError("كلمة المرور يجب أن تكون 8 أحرف على الأقل لحماية حسابك.");
      setLoading(false);
      return;
    }

    if (!formData.terms_accepted) {
      setError("يجب الموافقة على الشروط والأحكام وسياسة الضمان للمتابعة.");
      setLoading(false);
      return;
    }

    // --- إرسال البيانات ---
    try {
      const response = await authService.register(formData);
      
      // تخزين التوكن
      localStorage.setItem('access_token', response.token);
      
      setSuccess(true);
      
      // التوجيه لصفحة التحقق (OTP) بناءً على نص الزر في تصميمك
      if(formData.user_type=="customer"){
          setTimeout(() => {
        router.push('/'); 
      }, 1500);
      }
      if(formData.user_type=="workshop"){
          setTimeout(() => {
        router.push('/'); 
      }, 1500);
      }
      
    } catch (err: any) {
      console.error("🔥 تفاصيل خطأ إنشاء الحساب:", err.message);
      setError(err.message || "فشل الاتصال بالخادم. يرجى التأكد من تشغيل json-server.");
    } finally {
      setLoading(false);
    }
  };

  return { formData, handleChange, executeRegister, loading, error, success };
};