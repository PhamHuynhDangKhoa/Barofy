import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import {
  CartResponse,
  AddToCartRequest,
  UpdateCartItemRequest,
  RemoveCartItemsRequest,
  GetSelectedCartItemsRequest,
} from "@/types/cart";

async function getCart(): Promise<CartResponse> {
  const response = await api.get<ApiResponse<CartResponse>>(API_ENDPOINTS.CART.GET);
  return response.data.data!;
}

async function addItemToCart(request: AddToCartRequest): Promise<CartResponse> {
  const response = await api.post<ApiResponse<CartResponse>>(API_ENDPOINTS.CART.ADD_ITEM, request);
  return response.data.data!;
}

async function updateCartItemQuantity(
  productId: string,
  request: UpdateCartItemRequest,
): Promise<CartResponse> {
  const response = await api.patch<ApiResponse<CartResponse>>(
    API_ENDPOINTS.CART.UPDATE_ITEM(productId),
    request,
  );
  return response.data.data!;
}

async function removeItemFromCart(productId: string): Promise<CartResponse> {
  const response = await api.delete<ApiResponse<CartResponse>>(
    API_ENDPOINTS.CART.REMOVE_ITEM(productId),
  );
  return response.data.data!;
}

async function removeItemsFromCart(productIds: string[]): Promise<CartResponse> {
  const payload: RemoveCartItemsRequest = { productIds };
  const response = await api.delete<ApiResponse<CartResponse>>(API_ENDPOINTS.CART.REMOVE_ITEMS, {
    data: payload,
  });
  return response.data.data!;
}

async function clearCart(): Promise<CartResponse> {
  const response = await api.delete<ApiResponse<CartResponse>>(API_ENDPOINTS.CART.CLEAR);
  return response.data.data!;
}

async function getSelectedCartItems(cartItemIds: string[]): Promise<CartResponse> {
  const payload: GetSelectedCartItemsRequest = { cartItemIds };
  const response = await api.post<ApiResponse<CartResponse>>(
    API_ENDPOINTS.CART.GET_SELECTED_ITEMS,
    payload,
  );
  return response.data.data!;
}

export const cartService = {
  getCart,
  addItemToCart,
  updateCartItemQuantity,
  removeItemFromCart,
  removeItemsFromCart,
  clearCart,
  getSelectedCartItems,
};
