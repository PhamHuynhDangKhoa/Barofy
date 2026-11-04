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
    error: query.error,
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
    isRefetching: query.isRefetching,
    refetch: query.refetch,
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
        text1: "Address Deleted",
        text2: "Shipping address has been removed",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Delete Failed",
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
        text1: "Default Address Set",
        text2: "This address will be used for future orders",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Action Failed",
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
        text1: "Address Added",
        text2: "New shipping address added successfully",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Create Failed",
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
        text1: "Address Updated",
        text2: "Shipping address has been updated",
      });
    },
    onError: (error) => {
      Toast.show({
        type: "error",
        text1: "Update Failed",
        text2: getErrorMessage(error),
      });
    },
  });

  return {
    updateAddress: mutation.mutate,
    isUpdating: mutation.isPending,
  };
}
