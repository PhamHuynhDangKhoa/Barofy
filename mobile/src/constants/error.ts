import { ApiError } from "@/types/api";

export const ERROR_MESSAGES: Record<string, string> = {
  // Auth
  AUTH_ACCESS_TOKEN_EXPIRED: "Session expired. Please sign in again.",
  AUTH_INVALID_CREDENTIALS: "Invalid email or password.",

  // Server
  INVALID_INPUT: "Invalid information. Please check again.",
  NETWORK_ERROR: "No internet connection. Please retry.",
  TIMEOUT_ERROR: "Request timed out. Please retry.",
  INTERNAL_SERVER_ERROR: "Server error. Please try again later.",
};

export function getErrorMessage(error: unknown): string {
  const apiError = error as ApiError;
  if (!apiError?.response) {
    return apiError?.code === "ECONNABORTED"
      ? ERROR_MESSAGES.TIMEOUT_ERROR
      : ERROR_MESSAGES.NETWORK_ERROR;
  }

  const { errorCode, message } = apiError.response.data;

  return (
    (errorCode && ERROR_MESSAGES[errorCode]) || message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR
  );
}
