import { ApiResponse } from "@/types/api";
import { isAxiosError } from "axios";

export const ERROR_MESSAGES = {
  // Auth
  AUTH_ACCESS_TOKEN_EXPIRED: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  AUTH_REFRESH_TOKEN_INVALID: "Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.",
  AUTH_INVALID_CREDENTIALS: "Email hoặc mật khẩu không chính xác.",

  // Cart & Product
  INSUFFICIENT_STOCK: "Số lượng sản phẩm trong kho không đủ.",
  CART_ITEM_MAX_QUANTITY_EXCEEDED: "Giới hạn tối đa 99 sản phẩm mỗi mặt hàng.",
  PRODUCT_NOT_FOUND: "Sản phẩm không còn tồn tại.",
  PRODUCT_NOT_AVAILABLE: "Sản phẩm hiện không khả dụng.",
  CART_ITEM_NOT_FOUND: "Không tìm thấy sản phẩm trong giỏ hàng.",
  CART_EMPTY: "Giỏ hàng của bạn hiện đang trống.",

  // Order & Address
  ORDER_NOT_FOUND: "Không tìm thấy đơn hàng.",
  ORDER_CANNOT_BE_CANCELLED: "Không thể hủy đơn hàng ở trạng thái hiện tại.",
  ORDER_STATUS_INVALID: "Chuyển đổi trạng thái đơn hàng không hợp lệ.",
  ADDRESS_NOT_FOUND: "Không tìm thấy địa chỉ giao hàng.",

  // Network & System
  INVALID_INPUT: "Thông tin không hợp lệ. Vui lòng kiểm tra lại.",
  NETWORK_ERROR: "Không có kết nối mạng. Vui lòng thử lại.",
  TIMEOUT_ERROR: "Yêu cầu quá thời gian chờ. Vui lòng thử lại.",
  INTERNAL_SERVER_ERROR: "Lỗi hệ thống. Vui lòng thử lại sau.",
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
