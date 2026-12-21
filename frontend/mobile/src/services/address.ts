import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { AddressRequest, AddressResponse } from "@/types/address";

async function getMyAddresses(): Promise<AddressResponse[]> {
  const response = await api.get<ApiResponse<AddressResponse[]>>(API_ENDPOINTS.ADDRESSES.LIST);
  return response.data.data ?? [];
}

async function getDefaultAddress(): Promise<AddressResponse | null> {
  const response = await api.get<ApiResponse<AddressResponse>>(API_ENDPOINTS.ADDRESSES.DEFAULT);
  return response.data.data ?? null;
}

async function createAddress(data: AddressRequest): Promise<AddressResponse> {
  const response = await api.post<ApiResponse<AddressResponse>>(
    API_ENDPOINTS.ADDRESSES.CREATE,
    data,
  );
  return response.data.data!;
}

async function updateAddress(id: string, data: AddressRequest): Promise<AddressResponse> {
  const response = await api.put<ApiResponse<AddressResponse>>(
    API_ENDPOINTS.ADDRESSES.UPDATE(id),
    data,
  );
  return response.data.data!;
}

async function setDefaultAddress(id: string): Promise<AddressResponse> {
  const response = await api.patch<ApiResponse<AddressResponse>>(
    API_ENDPOINTS.ADDRESSES.SET_DEFAULT(id),
  );
  return response.data.data!;
}

async function deleteAddress(id: string): Promise<void> {
  await api.delete<ApiResponse<void>>(API_ENDPOINTS.ADDRESSES.DELETE(id));
}

export const addressService = {
  getMyAddresses,
  getDefaultAddress,
  createAddress,
  updateAddress,
  setDefaultAddress,
  deleteAddress,
};
