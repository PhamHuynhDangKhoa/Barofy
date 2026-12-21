import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import {
  AuthResponse,
  LoginRequest,
  RefreshTokenRequest,
  RegisterRequest,
  RegisterResponse,
  TokenResponse,
} from "@/types/auth";

async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await api.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.AUTH.LOGIN, data);
  return response.data.data!;
}

async function register(data: RegisterRequest): Promise<RegisterResponse> {
  const response = await api.post<ApiResponse<RegisterResponse>>(API_ENDPOINTS.AUTH.REGISTER, data);
  return response.data.data!;
}

async function logout(data: RefreshTokenRequest): Promise<void> {
  await api.post<ApiResponse<void>>(API_ENDPOINTS.AUTH.LOGOUT, data);
}

async function refresh(data: RefreshTokenRequest): Promise<TokenResponse> {
  const response = await api.post<ApiResponse<TokenResponse>>(API_ENDPOINTS.AUTH.REFRESH, data);
  return response.data.data!;
}

export const authService = {
  login,
  register,
  logout,
  refresh,
};
