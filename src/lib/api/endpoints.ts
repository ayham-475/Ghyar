

export const API_ENDPOINTS = {
  login: "users", // أو البحث داخل users
  register: "users",
  users: "users",
  stores: "stores",
     orders: "orders", //<-- هذا السطر يجب أن يكون موجوداً ومكتوباً بشكل صحيح

  workshops: "workshops",
  checkSlug: "stores",
} as const;