import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { CreateOrderRequest, OrderDetailResponse, OrderSummaryResponse } from "@/types/order";

async function createOrder(data: CreateOrderRequest): Promise<OrderDetailResponse> {
  const response = await api.post<ApiResponse<OrderDetailResponse>>(
    API_ENDPOINTS.ORDERS.CREATE,
    data,
  );
  return response.data.data!;
}

async function getMyOrders(): Promise<OrderSummaryResponse[]> {
  const response = await api.get<ApiResponse<OrderSummaryResponse[]>>(API_ENDPOINTS.ORDERS.LIST);
  return response.data.data ?? [];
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
  getOrderDetail,
  cancelOrder,
};
