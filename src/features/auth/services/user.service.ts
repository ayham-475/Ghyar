import { useState } from "react";
import { apiRequest } from "../../../lib/api/client";
import { API_ENDPOINTS } from "../../../lib/api/endpoints";
import type {
  LoginRequest,
  RegisterRequest,
  AuthResponse,
  RegisterResponseStore,
  AuthResponsestore,
  
} from "../types/auth";
import type { User } from "../types/user";
import { findDemoAccount, isDemoPhone } from "../data/demoAccounts";

export const authService = {
  // ==========================================
  // 1. تسجيل الدخول (Login)
  // ==========================================
  async login(data: LoginRequest): Promise<AuthResponse> {
    type UserWithPassword = User & {
  password?: string;
  user_Role?: 'customer' | 'seller' | 'workshop' | 'admin';
  user_role?: 'customer' | 'seller' | 'workshop' | 'admin';
};
    // الحسابات التجريبية: تعمل دائماً دون الحاجة إلى قاعدة بيانات أو خادم
    const demoAccount = findDemoAccount(data.phone, data.password);
    if (demoAccount) {
      return {
        user: demoAccount.user as unknown as User,
        store: demoAccount.store as unknown as RegisterResponseStore | null,
        workshop: demoAccount.workshop,
        token: `ghyar-demo-token-${demoAccount.key}`,
      };
    }

    if (isDemoPhone(data.phone)) {
      throw new Error("كلمة المرور غير صحيحة.");
    }

    try {

      // 1. جلب المستخدمين من خادم المحاكاة أو الباك إند مطابقة لرقم الهاتف
      // ملاحظة: في JSON Server يمكنك استخدام query params هكذا: users?phone=...
      const users = await apiRequest<UserWithPassword[]>(`${API_ENDPOINTS.users}?phone=${encodeURIComponent(data.phone)}`);
    const cleanPhone = data.phone.trim();
      let store: RegisterResponseStore | null = null;      // 2. التحقق من وجود المستخدم ومطابقة كلمة المرور
      const user = users.find((u) => u.phone === cleanPhone);

      if (!user) {
        throw new Error("رقم الهاتف غير مسجل في النظام.");
      }

      if (user.password && user.password !== data.password) {
        throw new Error("كلمة المرور غير صحيحة.");
      }
     
      if(user.user_role==="seller")
      {
      const Stores = await apiRequest<RegisterResponseStore[]>(`${API_ENDPOINTS.stores}`);
       store=Stores.find((s)=>  String(s.user_id)==String(user.id));      
      }
      if(user.user_role==="workshop"){

      }

      return {
         user,
         store,
        token: "ghyar-secure-jwt-token-mock-123",
      };
    } catch (error: any) {
      const isServerUnavailable =
        typeof error?.message === "string" &&
        (error.message.includes("NEXT_PUBLIC_API_BASE_URL") ||
          error.message.includes("الخادم مغلق"));
      if (isServerUnavailable) {
        throw new Error(
          "الخادم غير متاح حالياً. استخدم أحد الحسابات التجريبية أدناه للدخول."
        );
      }
      throw new Error(error.message || "فشل تسجيل الدخول. تحقق من بياناتك.");
    }
  },
// ==========================================
  // 4. تسجيل الخروج وإبطال الجلسة في الخادم
  // ==========================================
  async logout(): Promise<void> {
    try {
      const token =
        typeof window !== 'undefined'
          ? localStorage.getItem('access_token')
          : null;

      if (!token) return;

      // إبلاغ الخادم لإبطال التوكن وفك ربط fcm_token للجهاز
      await apiRequest('/auth/logout', {
        method: 'POST',
      });
    } catch {
      // نتجاهل أخطاء الشبكة أو عدم وجود المسار في json-server
      // لضمان قدرة المستخدم دائماً على تسجيل الخروج محلياً
    }
  },
  // ==========================================
// ==========================================
  // 2. إنشاء حساب مستخدم جديد (Register)
  // ==========================================
  async register(data: RegisterRequest): Promise<AuthResponse> {
    // 1. قراءة الدور المختار من الواجهة وتوحيد 'store' إلى 'seller'
    const rawRole =
      data.user_Role ||
      (data as unknown as Record<string, string>).user_role ||
      data.user_type ||
      'customer';

    const normalizedRole = rawRole === 'store' ? 'seller' : rawRole;

    // 2. تجهيز حمولة البيانات المطابقة تماماً لجدول users
    const newUserPayload = {
      phone: data.phone.trim(),
      password: data.password,
      full_name: data.full_name.trim(),
      user_role: normalizedRole, // سيُحفظ 'seller' للتاجر، 'workshop' للورشة، 'customer' للعميل
      city: data.city || 'صنعاء (أمانة العاصمة)',
      status: 'active',
      email: data.email?.trim() || null,
      phone_verified_at: new Date().toISOString(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    // 3. إرسال طلب POST إلى جدول users
    const newUser = await apiRequest<User>(API_ENDPOINTS.users, {
      method: 'POST',
      body: JSON.stringify(newUserPayload),
    });

    return {
      user: newUser,
      token: `ghyar-secure-jwt-token-${newUser.id}-${Date.now()}`,
    };
  },
  // ==========================================
  // 3. تسجيل متجر جديد للبائعين (Store Onboarding)
  // ==========================================
  async registerStore(data: RegisterResponseStore): Promise<AuthResponsestore> {
    const now = new Date().toISOString();

    // توليد رابط الـ slug ذكياً إذا لم يتم تمريره
    const generatedSlug =
      data.slug ||
      (data.store_name
        ? data.store_name
            .trim()
            .toLowerCase()
            .replace(/\s+/g, "-")
            .replace(/[^\w\u0600-\u06FF-]/g, "") +
          "-" +
          Math.floor(1000 + Math.random() * 9000)
        : "store-" + Date.now());

    // تجهيز بيانات المتجر مطابقة لجدول stores (3NF) الذي صممناه
    const newStorePayload = {
      user_id: data.user_id, // ربط المتجر بـ id المستخدم في جدول users
      store_name: data.store_name,
      slug: generatedSlug,
      logo_url: data.logo_url || "",
      city_id: data.city_id || 1,
      address_text: data.address_text || "",
      latitude: data.latitude ?? null,
      longitude: data.longitude ?? null,
      whatsapp_number: data.whatsapp_number || "",
      is_whatsapp_verified: false,
      is_business_verified: false, // يبقي معلقاً حتى مراجعة الإدارة
      is_store_verified: false,
      tax_number: data.tax_number || "",
      cr_expiry_date: data.cr_expiry_date || null,
      trust_score: 5.0,
      working_hours_json: data.working_hours_json || {},
      delivery_offered: data.delivery_offered ?? false,
      avg_response_time: 15,
      commission_rate: 5.00, // العمولة الافتراضية للمنصة
      bank_iban: data.bank_iban || "",
      return_policy_days: data.return_policy_days ?? 3,
      supported_brands: data.supported_brands || [],
      created_at: now,
      updated_at: now,
    };

    // إرسال الطلب إلى مسار المتاجر /stores
    const createdStore = await apiRequest<any>(API_ENDPOINTS.stores, {
      method: "POST",
      body: JSON.stringify(newStorePayload),
    });

    return {
      store: createdStore,
      token: "ghyar-secure-jwt-store-token-789",
    } as unknown as AuthResponsestore;
  },
};
