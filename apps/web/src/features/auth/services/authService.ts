import { api, setAccessToken } from "../../../lib/axios";

import type {
  AuthResponse,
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
  async login(data: LoginCredentials): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>(
      "/auth/login",
      data
    );

    const result = response.data.data;

    setAccessToken(result.accessToken);

    return result;
  },

  async register(data: RegisterCredentials): Promise<AuthResponse> {
    const response = await api.post<ApiResponse<AuthResponse>>(
      "/auth/register",
      data
    );

    const result = response.data.data;

    setAccessToken(result.accessToken);

    return result;
  },

  async refresh(): Promise<string> {
    const response = await api.post<
      ApiResponse<{ accessToken: string }>
    >("/auth/refresh");

    const token = response.data.data.accessToken;

    setAccessToken(token);

    return token;
  },

  async getCurrentUser(): Promise<AuthUser> {
    const response = await api.get<ApiResponse<{ user: AuthUser }>>(
      "/auth/me"
    );

    return response.data.data.user;
  },

  async logout(): Promise<void> {
    try {
      await api.post("/auth/logout");
    } finally {
      setAccessToken(null);
    }
  },

  async forgotPassword(
    data: ForgotPasswordCredentials
  ): Promise<void> {
    await api.post("/auth/forgot-password", data);
  },
};
