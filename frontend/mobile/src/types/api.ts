import { AxiosError } from "axios";

// ApiResponse from Backend
export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  errorCode?: string;
  data?: T;
  timestamp: string;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  isFirst: boolean;
  isLast: boolean;
}

// Normalized Axios from Axios
export type ApiError = AxiosError<ApiResponse>;
