import { useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { cartService } from "@/services/cart";
import { getErrorMessage } from "@/constants/error";
import { AddToCartRequest } from "@/types/cart";

export const CART_QUERY_KEY = ["cart"] as const;

export function useAddToCart() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (request: AddToCartRequest) => cartService.addItemToCart(request),

    onSuccess: (cart) => {
      queryClient.setQueryData(CART_QUERY_KEY, cart);
      Toast.show({
        type: "success",
        text1: "Added to Bag",
        text2: "Item successfully added to your bag",
      });
    },

    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Failed to Add to Bag",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    addToCart: mutation.mutate,
    isPending: mutation.isPending,
  };
}
