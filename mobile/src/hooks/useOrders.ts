import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { orderService } from "@/services/order";
import { useAuthStore } from "@/store/useAuthStore";
import { getErrorMessage } from "@/constants/error";
import { CART_QUERY_KEY } from "@/hooks/useCart";
import { CreateOrderRequest, OrderDetailResponse, OrderFilterRequest } from "@/types/order";

export const ORDERS_QUERY_KEY = ["orders"] as const;

export function useOrders(filter?: OrderFilterRequest) {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: [...ORDERS_QUERY_KEY, filter] as const,
    queryFn: () => orderService.getMyOrders(filter),
    enabled: Boolean(user),
  });

  return {
    orders: query.data ?? [],
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}

export function useOrderStatusCounts() {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: [...ORDERS_QUERY_KEY, "status-counts"] as const,
    queryFn: () => orderService.getMyOrderStatusCounts(),
    enabled: Boolean(user),
  });

  return {
    counts: query.data,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}

export function useOrderDetail(id?: string) {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: [...ORDERS_QUERY_KEY, "detail", id] as const,
    queryFn: () => orderService.getOrderDetail(id!),
    enabled: Boolean(user && id),
  });

  return {
    order: query.data ?? null,
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
    isError: query.isError,
  };
}

export function useCreateOrder() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (request: CreateOrderRequest) => orderService.createOrder(request),
    onSuccess: (newOrder: OrderDetailResponse) => {
      queryClient.setQueryData([...ORDERS_QUERY_KEY, "detail", newOrder.id], newOrder);
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });
      queryClient.invalidateQueries({ queryKey: CART_QUERY_KEY, exact: true });
      queryClient.removeQueries({ queryKey: [...CART_QUERY_KEY, "selected"] });

      Toast.show({
        type: "success",
        text1: "Đặt hàng thành công",
        text2: `Đơn hàng #${newOrder.orderNumber} đã được tạo`,
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Đặt hàng thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    createOrder: mutation.mutate,
    isPending: mutation.isPending,
  };
}

export function useCancelOrder() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: string) => orderService.cancelOrder(id),
    onSuccess: (updatedOrder: OrderDetailResponse) => {
      queryClient.setQueryData([...ORDERS_QUERY_KEY, "detail", updatedOrder.id], updatedOrder);
      queryClient.invalidateQueries({ queryKey: ORDERS_QUERY_KEY });

      Toast.show({
        type: "success",
        text1: "Đã hủy đơn hàng",
        text2: "Đơn hàng của bạn đã được hủy thành công",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Hủy đơn hàng thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    cancelOrder: mutation.mutate,
    isPending: mutation.isPending,
  };
}
