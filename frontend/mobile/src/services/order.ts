import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import {
  CreateOrderRequest,
  OrderDetailResponse,
  OrderFilterRequest,
  OrderStatusCountResponse,
  OrderSummaryResponse,
} from "@/types/order";

async function createOrder(data: CreateOrderRequest): Promise<OrderDetailResponse> {
  const response = await api.post<ApiResponse<OrderDetailResponse>>(
    API_ENDPOINTS.ORDERS.CREATE,
    data,
  );
  return response.data.data!;
}

async function getMyOrders(filter?: OrderFilterRequest): Promise<OrderSummaryResponse[]> {
  const response = await api.get<ApiResponse<OrderSummaryResponse[]>>(API_ENDPOINTS.ORDERS.LIST, {
    params: filter,
  });
  return response.data.data ?? [];
}

async function getMyOrderStatusCounts(): Promise<OrderStatusCountResponse> {
  const response = await api.get<ApiResponse<OrderStatusCountResponse>>(
    API_ENDPOINTS.ORDERS.STATUS_COUNTS,
  );
  return response.data.data!;
}

async function getOrderDetail(id: string): Promise<OrderDetailResponse> {
  const response = await api.get<ApiResponse<OrderDetailResponse>>(API_ENDPOINTS.ORDERS.DETAIL(id));
  return response.data.data!;
}

async function cancelOrder(id: string): Promise<OrderDetailResponse> {
  const response = await api.patch<ApiResponse<OrderDetailResponse>>(
    API_ENDPOINTS.ORDERS.CANCEL(id),
  );
  return response.data.data!;
}

export const orderService = {
  createOrder,
  getMyOrders,
  getMyOrderStatusCounts,
  getOrderDetail,
  cancelOrder,
};
