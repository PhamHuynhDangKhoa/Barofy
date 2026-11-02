import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { CartResponse, AddToCartRequest } from "@/types/cart";

async function addItemToCart(request: AddToCartRequest): Promise<CartResponse> {
  const response = await api.post<ApiResponse<CartResponse>>(API_ENDPOINTS.CART.ADD_ITEM, request);
  return response.data.data!;
}

export const cartService = {
  addItemToCart,
};
