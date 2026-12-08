import { api } from "../../../lib/axios";

import type {
  AuthUser,
  LoginCredentials,
  RegisterCredentials,
  ForgotPasswordCredentials,
} from "../types/auth.types";

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const authService = {
  async login(data: LoginCredentials): Promise<AuthUser> {
    const response = await api.post<ApiResponse<{ user: AuthUser }>>(
      "/auth/login",
      data
    );

    return response.data.data.user;
  },

  async register(data: RegisterCredentials): Promise<AuthUser> {
    const response = await api.post<ApiResponse<{ user: AuthUser }>>(
      "/auth/register",
      data
    );

    return response.data.data.user;
  },

  async getCurrentUser(): Promise<AuthUser> {
    const response = await api.get<ApiResponse<{ user: AuthUser }>>(
      "/auth/me"
    );

    return response.data.data.user;
  },

  async logout(): Promise<void> {
    await api.post("/auth/logout");
  },

  async forgotPassword(
    data: ForgotPasswordCredentials
  ): Promise<void> {
    await api.post("/auth/forgot-password", data);
  },
};
