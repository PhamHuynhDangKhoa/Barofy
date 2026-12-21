import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { WishlistItemResponse, RemoveWishlistItemsRequest } from "@/types/wishlist";

async function getWishlist(): Promise<WishlistItemResponse[]> {
  const response = await api.get<ApiResponse<WishlistItemResponse[]>>(API_ENDPOINTS.WISHLIST.GET);
  return response.data.data ?? [];
}

async function addToWishlist(productId: string): Promise<WishlistItemResponse> {
  const response = await api.post<ApiResponse<WishlistItemResponse>>(
    API_ENDPOINTS.WISHLIST.ADD_ITEM(productId),
  );
  return response.data.data!;
}

async function removeFromWishlist(productId: string): Promise<void> {
  await api.delete<ApiResponse<void>>(API_ENDPOINTS.WISHLIST.REMOVE_ITEM(productId));
}

async function removeItemsFromWishlist(productIds: string[]): Promise<void> {
  const payload: RemoveWishlistItemsRequest = { productIds };
  await api.delete<ApiResponse<void>>(API_ENDPOINTS.WISHLIST.REMOVE_ITEMS, {
    data: payload,
  });
}

async function clearWishlist(): Promise<void> {
  await api.delete<ApiResponse<void>>(API_ENDPOINTS.WISHLIST.CLEAR);
}

export const wishlistService = {
  getWishlist,
  addToWishlist,
  removeFromWishlist,
  removeItemsFromWishlist,
  clearWishlist,
};
