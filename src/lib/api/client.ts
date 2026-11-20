export interface ApiOptions extends Omit<RequestInit, 'headers'> {
  headers?: Record<string, string>;
}



export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { headers, ...requestOptions } = options;
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
  }
console.log("sucess cleint")
  // 🟢 حماية جديدة: إذا كان المسار مفقوداً، نوقف الكود ونطبع خطأ واضح
  if (!endpoint) {
    throw new Error("خطأ برمجي: المسار (endpoint) غير معرف. تأكد من إضافته في ملف API_ENDPOINTS.");
  }

  const url = new URL(
    `${API_BASE_URL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`
  );

  let response: Response;

  // محاولة الاتصال بالخادم (هنا نصطاد خطأ الخادم المغلق)
  try {
    response = await fetch(url.toString(), {
      ...requestOptions,
      cache: "no-store",
      headers: {
        ...(requestOptions.body ? { "Content-Type": "application/json" } : {}),
        ...headers  ,
      },
    });
  } catch (networkError) {
    throw new Error("الخادم مغلق حالياً. الرجاء تشغيل JSON Server.");
  }

  // قراءة الاستجابة كنص مرة واحدة فقط لتجنب خطأ (body stream already read)
  const rawText = await response.text();
  let data: any = null;

  try {
    data = rawText ? JSON.parse(rawText) : null;
  } catch {
    data = rawText; 
  }

  if (!response.ok) {
    let errorMessage = `خطأ في الخادم (الكود: ${response.status})`;

    if (data && typeof data === "object" && Object.keys(data).length > 0 && data.message) {
      errorMessage = data.message;
    } else if (typeof data === "string" && data.trim().length > 0) {
      errorMessage = data;
    }

    throw new Error(errorMessage);
  }

  return data as T;
}