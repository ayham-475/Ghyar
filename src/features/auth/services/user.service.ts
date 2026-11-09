import { apiRequest } from "../../../lib/api/client";
import { API_ENDPOINTS } from "../../../lib/api/endpoints";
import type { User } from "../types/user";

export const userService = {
  getAll(): Promise<User[]> {
    return apiRequest<User[]>(API_ENDPOINTS.users);
  },

  getById(id: number | string): Promise<User> {
    return apiRequest<User>(`${API_ENDPOINTS.users}/${id}`);
  },
};  