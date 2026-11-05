import { ApiResponse } from "@/types/api";
import { isAxiosError } from "axios";

export const ERROR_MESSAGES = {
  // Auth
  AUTH_ACCESS_TOKEN_EXPIRED: "Session expired. Please sign in again.",
  AUTH_INVALID_CREDENTIALS: "Invalid email or password.",

  // Cart & Product
  INSUFFICIENT_STOCK: "Not enough items in stock.",
  CART_ITEM_MAX_QUANTITY_EXCEEDED: "Limit of 99 items per product.",
  PRODUCT_NOT_FOUND: "Product no longer exists.",
  PRODUCT_NOT_AVAILABLE: "Product is currently unavailable.",
  CART_ITEM_NOT_FOUND: "Item not found in cart.",
  CART_EMPTY: "Your cart is currently empty.",

  // Order & Address
  ORDER_NOT_FOUND: "Order not found.",
  ORDER_CANNOT_BE_CANCELLED: "Order cannot be cancelled in its current state.",
  ORDER_STATUS_INVALID: "Invalid order status transition.",
  ADDRESS_NOT_FOUND: "Shipping address not found.",

  // Network & System
  INVALID_INPUT: "Invalid information. Please check again.",
  NETWORK_ERROR: "No internet connection. Please retry.",
  TIMEOUT_ERROR: "Request timed out. Please retry.",
  INTERNAL_SERVER_ERROR: "Server error. Please try again later.",
} as const;

export type ErrorCode = keyof typeof ERROR_MESSAGES;

export function getErrorMessage(error: unknown): string {
  // 1. Error by Axios
  if (isAxiosError<ApiResponse>(error)) {
    // No response from server
    if (!error.response) {
      if (error.code === "ECONNABORTED") {
        return ERROR_MESSAGES.TIMEOUT_ERROR;
      }
      if (error.code === "ERR_NETWORK" || error.message?.includes("Network Error")) {
        return ERROR_MESSAGES.NETWORK_ERROR;
      }
      return ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
    }

    // Have response from server
    const { errorCode, message: backendMessage } = error.response.data ?? {};

    if (errorCode && errorCode in ERROR_MESSAGES) {
      return ERROR_MESSAGES[errorCode as ErrorCode];
    }

    return backendMessage || ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
  }

  // 2. Error by JS
  if (error instanceof Error) {
    return error.message || ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
  }

  // 3. Error is string
  if (typeof error === "string") {
    return error;
  }

  return ERROR_MESSAGES.INTERNAL_SERVER_ERROR;
}
