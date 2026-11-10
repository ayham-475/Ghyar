import type { User } from "./user";

// البيانات المُرسلة عند تسجيل الدخول
export interface LoginRequest {
  phone: string;
  password: string; // تُرسل كنص عادي (Plain text) عبر اتصال مشفر HTTPS
}

// البيانات المُرسلة عند إنشاء حساب جديد

// البيانات المُستقبلة من الخادم بعد نجاح المصادقة (هذا ما سيرسله Django لاحقاً)
export interface AuthResponse {
  user: User;
  token: string; // رمز الوصول (JWT)
  refresh_token?: string; // لتجديد الجلسة بأمان
}


// أضف هذه الواجهة إلى ملف الأنواع
export interface RegisterRequest {
  user_type: "customer" | "seller"; // "أنا مشتري" أو "أنا متجر"
  full_name: string;
  phone: string;
  password: string;
  password_confirmation: string;
  city: string; // المحافظة / المدينة
  terms_accepted: boolean; // أوافق على الشروط
}