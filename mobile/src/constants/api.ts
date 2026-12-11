// Backend base API URL:
export const API_BASE_URL = process.env.EXPO_PUBLIC_API_URL || "http://10.0.2.2:8080/api";

// API Endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    REFRESH: "/auth/refresh",
    LOGOUT: "/auth/logout",
  },
  CATEGORIES: {
    LIST: "/categories",
    DETAIL: (id: string) => `/categories/${id}`,
  },
  PRODUCTS: {
    LIST: "/products",
    DETAIL: (id: string) => `/products/${id}`,
  },
  CART: {
    GET: "/cart",
    ADD_ITEM: "/cart/items",
    UPDATE_ITEM: (productId: string) => `/cart/items/${productId}`,
    REMOVE_ITEM: (productId: string) => `/cart/items/${productId}`,
    REMOVE_ITEMS: "/cart/items",
    CLEAR: "/cart",
    GET_SELECTED_ITEMS: "/cart/selected-items",
  },
  WISHLIST: {
    GET: "/wishlist",
    ADD_ITEM: (productId: string) => `/wishlist/${productId}`,
    REMOVE_ITEM: (productId: string) => `/wishlist/${productId}`,
    REMOVE_ITEMS: "/wishlist/items",
    CLEAR: "/wishlist",
  },
  ADDRESSES: {
    LIST: "/addresses",
    DEFAULT: "/addresses/default",
    CREATE: "/addresses",
    UPDATE: (id: string) => `/addresses/${id}`,
    SET_DEFAULT: (id: string) => `/addresses/${id}/default`,
    DELETE: (id: string) => `/addresses/${id}`,
  },
  ORDERS: {
    CREATE: "/orders",
    LIST: "/orders",
    STATUS_COUNTS: "/orders/status-counts",
    DETAIL: (id: string) => `/orders/${id}`,
    CANCEL: (id: string) => `/orders/${id}/cancel`,
  },
  CONFIG: {
    PRICING: "/configs/pricing",
  },
  AI: {
    CHAT: "/ai/rag/chat",
  },
} as const;
