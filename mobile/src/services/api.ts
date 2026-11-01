import { API_BASE_URL, API_ENDPOINTS } from "@/constants/api";
import { authActions, useAuthStore } from "@/store/useAuthStore";
import { create, InternalAxiosRequestConfig, isAxiosError } from "axios";
import { authService } from "./auth";
import { ApiResponse } from "@/types/api";
import { ERROR_MESSAGES } from "@/constants/error";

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

let refreshPromise: Promise<string> | null = null;

async function handleRefreshToken(): Promise<string> {
  try {
    const refreshToken = useAuthStore.getState().refreshToken;
    if (!refreshToken) {
      // this error is trigger for catch
      throw new Error(ERROR_MESSAGES.AUTH_ACCESS_TOKEN_EXPIRED);
    }

    const { accessToken, refreshToken: newRefreshToken } = await authService.refresh({
      refreshToken,
    });

    // Update tokens in both SecureStore and Zustand RAM
    await authActions.setTokens(accessToken, newRefreshToken);
    return accessToken;
  } catch (error) {
    await authActions.logout();
    throw error;
  } finally {
    refreshPromise = null;
  }
}

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().accessToken;

    if (token) {
      if (config.headers?.set) {
        config.headers.set("Authorization", `Bearer ${token}`);
      } else {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error: unknown) => Promise.reject(error),
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    // 1. Guard check: only process Axios errors
    if (!isAxiosError<ApiResponse>(error)) {
      return Promise.reject(error);
    }

    const originalRequest = error.config as RetryConfig | undefined;
    const { errorCode } = error.response?.data ?? {};
    const isTokenExpired = errorCode === "AUTH_ACCESS_TOKEN_EXPIRED";
    const isRefreshEndpoint = originalRequest?.url?.includes(API_ENDPOINTS.AUTH.REFRESH);

    // 2. Guard check: bypass if not an expired token, already retried, or coming from the refresh API itself
    if (!originalRequest || !isTokenExpired || originalRequest._retry || isRefreshEndpoint) {
      return Promise.reject(error);
    }

    // Mark request as retried to avoid infinite loops
    originalRequest._retry = true;

    try {
      // Reuse existing Promise if a refresh is already in-flight
      if (!refreshPromise) {
        refreshPromise = handleRefreshToken();
      }

      const newAccessToken = await refreshPromise;

      // Update Authorization header for retry
      if (originalRequest.headers?.set) {
        originalRequest.headers.set("Authorization", `Bearer ${newAccessToken}`);
      } else {
        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
      }

      return api(originalRequest);
    } catch {
      return Promise.reject(error);
    }
  },
);

export default api;
