import { ApiError } from "@/types/api";

export const ERROR_MESSAGES = {
  // Auth
  AUTH_ACCESS_TOKEN_EXPIRED: "Session expired. Please sign in again.",
  AUTH_INVALID_CREDENTIALS: "Invalid email or password.",

  // Network & System
  INVALID_INPUT: "Invalid information. Please check again.",
  NETWORK_ERROR: "No internet connection. Please retry.",
  TIMEOUT_ERROR: "Request timed out. Please retry.",
  INTERNAL_SERVER_ERROR: "Server error. Please try again later.",
} as const;

export type ErrorCode = keyof typeof ERROR_MESSAGES;

export function getErrorMessage(error: unknown): string {
  const apiError = error as ApiError;
  if (!apiError?.response) {
    if (apiError?.code === "ECONNABORTED") {
      return ERROR_MESSAGES.TIMEOUT_ERROR;
    }
    if (apiError?.code === "ERR_NETWORK") {
      return ERROR_MESSAGES.NETWORK_ERROR;
    }
    return ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
  }

  const { errorCode, message } = apiError.response.data || {};

  if (errorCode && errorCode in ERROR_MESSAGES) {
    return ERROR_MESSAGES[errorCode as ErrorCode];
  }

  return message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
}
