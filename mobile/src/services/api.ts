import { create } from "axios";
import { API_BASE_URL } from "@/constants/api";
import { tokenService } from "./token";
import { ApiError } from "@/types/api";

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
    const token = await tokenService.getAccessToken();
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
  (error) => {
    return Promise.reject(error);
  },
);

if (__DEV__) {
  api.interceptors.response.use(
    (response) => response,
    (error) => {
      logApiError(error);
      return Promise.reject(error);
    },
  );
}

function logApiError(error: ApiError) {
  const method = (error.config?.method?.toUpperCase() ?? "GET").padEnd(6);
  const status = String(error.response?.status ?? "ERR").padEnd(6);
  const message = error.response?.data?.message ?? error.message;
  const errorCode = error.response?.data?.errorCode ? ` [${error.response.data.errorCode}]` : "";

  console.log(`[HTTP ERROR] <-- ${status} ${method} ${error.config?.url} | ${message}${errorCode}`);
}

export default api;
