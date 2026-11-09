
export interface User {
  id: number | string;
  phone: string;
  phone_verified_at: string | null;
  full_name: string;
  user_Role: "customer" | "seller" | "workshop" | "admin";
  status: "active" | "inactive" | "suspended";
  created_at: string;
  updated_at: string;
}