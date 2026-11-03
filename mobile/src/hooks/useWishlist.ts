import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { wishlistService } from "@/services/wishlist";
import { useAuthStore } from "@/store/useAuthStore";
import { getErrorMessage } from "@/constants/error";
import { WishlistItemResponse } from "@/types/wishlist";

export const WISHLIST_QUERY_KEY = ["wishlist"] as const;

function handleWishlistError(title: string, error: unknown) {
  Toast.show({
    type: "error",
    text1: title,
    text2: getErrorMessage(error),
  });
}

export function useWishlist() {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: () => wishlistService.getWishlist(),
    enabled: !!user,
  });

  return {
    wishlist: query.data,
    items: query.data ?? [],
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}

export function useIsWishlisted(productId: string): boolean {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: WISHLIST_QUERY_KEY,
    queryFn: () => wishlistService.getWishlist(),
    enabled: !!user,
    select: (items) => items.some((item) => item.product.id === productId),
  });

  return query.data ?? false;
}

export function useToggleWishlist() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: async (productId: string) => {
      const currentItems =
        queryClient.getQueryData<WishlistItemResponse[]>(WISHLIST_QUERY_KEY) ?? [];
      const isWishlisted = currentItems.some((item) => item.product.id === productId);

      if (isWishlisted) {
        await wishlistService.removeFromWishlist(productId);
        return { action: "removed" as const, productId };
      } else {
        const newItem = await wishlistService.addToWishlist(productId);
        return { action: "added" as const, productId, newItem };
      }
    },
    onSuccess: (result) => {
      if (result.action === "added" && result.newItem) {
        queryClient.setQueryData<WishlistItemResponse[]>(WISHLIST_QUERY_KEY, (old = []) => [
          result.newItem!,
          ...old.filter((item) => item.product.id !== result.productId),
        ]);
        Toast.show({
          type: "success",
          text1: "Added to Wishlist",
          text2: "Item added to your wishlist",
        });
      } else {
        queryClient.setQueryData<WishlistItemResponse[]>(WISHLIST_QUERY_KEY, (old = []) =>
          old.filter((item) => item.product.id !== result.productId),
        );
        Toast.show({
          type: "success",
          text1: "Removed from Wishlist",
          text2: "Item removed from your wishlist",
        });
      }
    },
    onError: (error) => handleWishlistError("Wishlist Update Failed", error),
  });

  return {
    toggleWishlist: mutation.mutate,
    isPending: mutation.isPending,
  };
}

export function useRemoveFromWishlist() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (productId: string) => wishlistService.removeFromWishlist(productId),
    onSuccess: (_, productId) => {
      queryClient.setQueryData<WishlistItemResponse[]>(WISHLIST_QUERY_KEY, (old = []) =>
        old.filter((item) => item.product.id !== productId),
      );
      Toast.show({
        type: "success",
        text1: "Removed from Wishlist",
        text2: "Item was removed from your wishlist",
      });
    },
    onError: (error) => handleWishlistError("Delete Failed", error),
  });

  return {
    removeItem: mutation.mutate,
    isPending: mutation.isPending,
  };
}

// 5. Bulk remove mutation hook
export function useRemoveWishlistItems() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (productIds: string[]) => wishlistService.removeItemsFromWishlist(productIds),
    onSuccess: (_, productIds) => {
      const idSet = new Set(productIds);
      queryClient.setQueryData<WishlistItemResponse[]>(WISHLIST_QUERY_KEY, (old = []) =>
        old.filter((item) => !idSet.has(item.product.id)),
      );
      Toast.show({
        type: "success",
        text1: "Removed from Wishlist",
        text2: "Selected items removed from your wishlist",
      });
    },
    onError: (error) => handleWishlistError("Delete Failed", error),
  });

  return {
    removeItems: mutation.mutate,
    isPending: mutation.isPending,
  };
}

// 6. Clear entire wishlist mutation hook
export function useClearWishlist() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: () => wishlistService.clearWishlist(),
    onSuccess: () => {
      queryClient.setQueryData<WishlistItemResponse[]>(WISHLIST_QUERY_KEY, []);
      Toast.show({
        type: "success",
        text1: "Wishlist Cleared",
        text2: "All items removed from your wishlist",
      });
    },
    onError: (error) => handleWishlistError("Clear Failed", error),
  });

  return {
    clearWishlist: mutation.mutate,
    isPending: mutation.isPending,
  };
}
