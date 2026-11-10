export async function apiRequest<T>(
  endpoint: string,
  options: ApiOptions = {}
): Promise<T> {
  const { headers, ...requestOptions } = options;
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not configured");
  }

  const url = new URL(
    `${API_BASE_URL.replace(/\/+$/, "")}/${endpoint.replace(/^\/+/, "")}`
  );

  let response: Response;

  // 1. محاولة الاتصال بالخادم (هنا نصطاد خطأ الخادم المغلق)
  try {
    response = await fetch(url.toString(), {
      ...requestOptions,
      cache: "no-store",
      headers: {
        ...(requestOptions.body ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
    });
  } catch (networkError) {
    // هذا الخطأ يظهر فقط إذا كان الخادم مطفأ (CONNECTION_REFUSED)
    throw new Error("الخادم مغلق حالياً. الرجاء تشغيل JSON Server.");
  }

  // 2. إذا تم الاتصال، نتحقق هل النتيجة ناجحة أم فيها خطأ (مثل 404 أو 401)
if (!response.ok) {
    let errorMessage = `خطأ في الخادم (الكود: ${response.status})`;
    try {
      const errorData = await response.json();
      // التحقق من أن الكائن ليس فارغاً {}
      if (Object.keys(errorData).length > 0 && errorData.message) {
        errorMessage = errorData.message;
      }
    } catch (e) {
      const errorText = await response.text();
      if (errorText) errorMessage = errorText;
    }
    throw new Error(errorMessage);
  }
  // 3. إرجاع البيانات في حال النجاح
  return response.json() as Promise<T>;
}
