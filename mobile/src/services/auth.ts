import { api } from "./api";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { tokenService } from "./token";
import { AuthResponse, LoginRequest, RegisterRequest, RegisterResponse } from "@/types/auth";

async function login(data: LoginRequest): Promise<AuthResponse> {
  const response = await api.post<ApiResponse<AuthResponse>>(API_ENDPOINTS.AUTH.LOGIN, data);
  return response.data.data!;
}

async function register(data: RegisterRequest): Promise<RegisterResponse> {
  const response = await api.post<ApiResponse<RegisterResponse>>(API_ENDPOINTS.AUTH.REGISTER, data);
  return response.data.data!;
}

async function logout(): Promise<void> {
  const refreshToken = await tokenService.getRefreshToken();
  if (refreshToken) {
    await api.post<ApiResponse<void>>(API_ENDPOINTS.AUTH.LOGOUT, { refreshToken });
  }
}

export const authService = {
  login,
  register,
  logout,
};
