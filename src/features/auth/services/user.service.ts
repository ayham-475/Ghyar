import { apiRequest } from "../../../lib/api/client";
import { API_ENDPOINTS } from "../../../lib/api/endpoints";
import type { LoginRequest, RegisterRequest, AuthResponse } from "../types/auth";
import type { User } from "../types/user";

export const authService = {
  async login(data: LoginRequest): Promise<AuthResponse> {
    
    // 1. بما أن json-server لا يملك نظام تسجيل دخول، سنسأله عن كل المستخدمين
    const users = await apiRequest<User[]>(API_ENDPOINTS.users);

    // 2. نبحث عن المستخدم الذي يتطابق رقم هاتفه مع ما أدخله في الواجهة
    const user = users.find((u) => u.phone === data.phone);

    // 3. إذا وجدناه (وللتبسيط سنعتبر كلمة المرور صحيحة لأن json-server لا يملك كلمات مرور)
    if (user) {
      return {
        user: user,
        token: "json-server-fake-token-123", // نعطي توكن وهمي لكي يرضى كود الواجهة
      };
    } else {
      // 4. إذا لم نجد الرقم، نرمي خطأ
      throw new Error("رقم الهاتف أو كلمة المرور غير صحيحة");
    }
  },
async register(data: RegisterRequest): Promise<AuthResponse> {
    // 1. إعادة ترتيب البيانات لتطابق شكل جدول المستخدمين بالكامل
    const newUserPayload = {
      full_name: data.full_name,
        phone: data.phone,
      password: data.password,             // ✅ تمت إضافة كلمة المرور (غير مشفرة لغرض التطوير)
      phone_verified_at: null,             // ✅ تمت الإضافة (null تعني أن الحساب جديد ولم يتم تفعيل الـ OTP بعد)
      user_Role: data.user_type, 
      city: data.city,
      status: "active",
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString() // ✅ إضافة تاريخ التحديث لاكتمال الهيكلة
    };

    // 2. إرسال الطلب إلى مسار /users ليقوم json-server بحفظ كل الحقول
    const newUser = await apiRequest<User>(API_ENDPOINTS.users, {
      method: "POST",
      body: JSON.stringify(newUserPayload),
    });

    // 3. إرجاع استجابة تحاكي الرد الحقيقي
    return {
      user: newUser,
      token: "json-server-fake-register-token-12345"
    };
  }


};  