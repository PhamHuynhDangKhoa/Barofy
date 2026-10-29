import { create, InternalAxiosRequestConfig } from "axios";
import { API_BASE_URL, API_ENDPOINTS } from "@/constants/api";
import { ERROR_MESSAGES } from "@/constants/error";
import { storageService } from "./storage";
import { authService } from "./auth";
import { authActions } from "@/store/useAuthStore";
import { ApiError } from "@/types/api";

interface RetryConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

export const api = create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await storageService.getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => response,
  async (error: ApiError) => {
    const originalRequest = error.config as RetryConfig | undefined;

    const isTokenExpired = error.response?.data?.errorCode === "AUTH_ACCESS_TOKEN_EXPIRED";
    const isRefreshEndpoint = originalRequest?.url?.includes(API_ENDPOINTS.AUTH.REFRESH);

    // Guard Clause: Exit immediately if refresh conditions are not met.
    if (!originalRequest || !isTokenExpired || originalRequest._retry || isRefreshEndpoint) {
      return Promise.reject(error);
    }

    // originalRequest definitely exists
    originalRequest._retry = true;

    try {
      const refreshToken = await storageService.getRefreshToken();
      if (!refreshToken) {
        throw new Error("No refresh token available");
      }

      const { accessToken, refreshToken: newRefreshToken } = await authService.refresh({
        refreshToken,
      });
      await storageService.setTokens(accessToken, newRefreshToken);

      originalRequest.headers.Authorization = `Bearer ${accessToken}`;
      return api(originalRequest);
    } catch {
      await authActions.logout(ERROR_MESSAGES.AUTH_ACCESS_TOKEN_EXPIRED);
      return Promise.reject(error);
    }
  },
);

export default api;
