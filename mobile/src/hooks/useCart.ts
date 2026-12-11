import { useQuery, useMutation, useQueryClient, QueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { cartService } from "@/services/cart";
import { useAuthStore } from "@/store/useAuthStore";
import { getErrorMessage } from "@/constants/error";
import { AddToCartRequest, CartResponse } from "@/types/cart";

export const CART_QUERY_KEY = ["cart"] as const;

interface ToastNotification {
  text1: string;
  text2: string;
}

// Shared helper to update cache and trigger success feedback toasts
function syncCartCache(
  queryClient: QueryClient,
  updatedCart: CartResponse,
  notification?: ToastNotification,
) {
  queryClient.setQueryData(CART_QUERY_KEY, updatedCart);
  if (notification) {
    Toast.show({
      type: "success",
      text1: notification.text1,
      text2: notification.text2,
    });
  }
}

// Shared error handler
function handleCartError(title: string, error: unknown) {
  Toast.show({
    type: "error",
    text1: title,
    text2: getErrorMessage(error),
  });
}

// Query hook for fetching current user's cart
export function useCart() {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: CART_QUERY_KEY,
    queryFn: () => cartService.getCart(),
    enabled: !!user,
  });

  return {
    cart: query.data,
    items: query.data?.items ?? [],
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}

// Query hook for fetching selected cart items for checkout
export function useSelectedCartItems(cartItemIds: string[]) {
  const user = useAuthStore((state) => state.user);
  const serializedIds = cartItemIds.slice().sort().join(",");

  const query = useQuery({
    queryKey: [...CART_QUERY_KEY, "selected", serializedIds] as const,
    queryFn: () => cartService.getSelectedCartItems(cartItemIds),
    enabled: !!user && cartItemIds.length > 0,
    staleTime: 0,
  });

  return {
    cart: query.data,
    items: query.data?.items ?? [],
    isLoading: query.isLoading,
    error: query.error,
  };
}

// Mutation hook to add an item to the cart
export function useAddToCart() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (request: AddToCartRequest) => cartService.addItemToCart(request),
    onSuccess: (cart) =>
      syncCartCache(queryClient, cart, {
        text1: "Đã thêm vào giỏ hàng",
        text2: "Đã thêm sản phẩm vào giỏ",
      }),
    onError: (error) => handleCartError("Thêm vào giỏ hàng thất bại", error),
  });

  return {
    addToCart: mutation.mutate,
    isPending: mutation.isPending,
  };
}

// Mutation hook to update item quantity in the cart
export function useUpdateCartQuantity() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ productId, quantity }: { productId: string; quantity: number }) =>
      cartService.updateCartItemQuantity(productId, { quantity }),
    onSuccess: (updatedCart) => syncCartCache(queryClient, updatedCart),
    onError: (error) => handleCartError("Cập nhật thất bại", error),
  });

  return {
    updateQuantity: mutation.mutate,
    isPending: mutation.isPending,
  };
}

// Mutation hook to remove a single item from the cart
export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (productId: string) => cartService.removeItemFromCart(productId),
    onSuccess: (updatedCart) =>
      syncCartCache(queryClient, updatedCart, {
        text1: "Đã xóa khỏi giỏ hàng",
        text2: "Đã xóa sản phẩm khỏi giỏ",
      }),
    onError: (error) => handleCartError("Xóa thất bại", error),
  });

  return {
    removeItem: mutation.mutate,
    isPending: mutation.isPending,
  };
}

// Mutation hook to bulk remove multiple items from the cart
export function useRemoveCartItems() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (productIds: string[]) => cartService.removeItemsFromCart(productIds),
    onSuccess: (updatedCart) =>
      syncCartCache(queryClient, updatedCart, {
        text1: "Đã xóa khỏi giỏ hàng",
        text2: "Đã xóa các sản phẩm đã chọn",
      }),
    onError: (error) => handleCartError("Xóa thất bại", error),
  });

  return {
    removeItems: mutation.mutate,
    isPending: mutation.isPending,
  };
}

// Mutation hook to clear all items from the cart
export function useClearCart() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => cartService.clearCart(),
    onSuccess: (updatedCart) =>
      syncCartCache(queryClient, updatedCart, {
        text1: "Đã làm trống giỏ hàng",
        text2: "Đã xóa toàn bộ sản phẩm trong giỏ",
      }),
    onError: (error) => handleCartError("Xóa thất bại", error),
  });

  return {
    clearCart: mutation.mutate,
    isPending: mutation.isPending,
  };
}
