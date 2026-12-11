import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import Toast from "react-native-toast-message";
import { addressService } from "@/services/address";
import { useAuthStore } from "@/store/useAuthStore";
import { getErrorMessage } from "@/constants/error";
import { AddressRequest } from "@/types/address";

export const ADDRESSES_QUERY_KEY = ["addresses"] as const;

export function useAddresses() {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: ADDRESSES_QUERY_KEY,
    queryFn: () => addressService.getMyAddresses(),
    enabled: !!user,
  });

  return {
    addresses: query.data ?? [],
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}

export function useDefaultAddress() {
  const user = useAuthStore((state) => state.user);

  const query = useQuery({
    queryKey: [...ADDRESSES_QUERY_KEY, "default"] as const,
    queryFn: () => addressService.getDefaultAddress(),
    enabled: !!user,
  });

  return {
    defaultAddress: query.data ?? null,
    isLoading: query.isLoading,
  };
}

export function useDeleteAddress() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: string) => addressService.deleteAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      Toast.show({
        type: "success",
        text1: "Đã xóa địa chỉ",
        text2: "Địa chỉ giao hàng đã được xóa",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Xóa địa chỉ thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    deleteAddress: mutation.mutate,
    isDeleting: mutation.isPending,
  };
}

export function useSetDefaultAddress() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (id: string) => addressService.setDefaultAddress(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      Toast.show({
        type: "success",
        text1: "Đã đặt làm mặc định",
        text2: "Địa chỉ này sẽ được dùng cho các đơn hàng tới",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Thao tác thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    setDefaultAddress: mutation.mutate,
    isSettingDefault: mutation.isPending,
  };
}

export function useCreateAddress() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: (data: AddressRequest) => addressService.createAddress(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      Toast.show({
        type: "success",
        text1: "Đã thêm địa chỉ",
        text2: "Địa chỉ giao hàng mới đã được lưu",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Thêm địa chỉ thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    createAddress: mutation.mutate,
    isCreating: mutation.isPending,
  };
}

export function useUpdateAddress() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: AddressRequest }) =>
      addressService.updateAddress(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ADDRESSES_QUERY_KEY });
      Toast.show({
        type: "success",
        text1: "Đã cập nhật địa chỉ",
        text2: "Địa chỉ giao hàng đã được cập nhật",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Cập nhật thất bại",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    updateAddress: mutation.mutate,
    isUpdating: mutation.isPending,
  };
}
