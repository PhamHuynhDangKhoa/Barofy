import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import {
  ProductSummaryResponse,
  ProductDetailResponse,
  ProductFilterParams,
} from "@/types/product";

async function getActiveProducts(params?: ProductFilterParams): Promise<ProductSummaryResponse[]> {
  const response = await api.get<ApiResponse<ProductSummaryResponse[]>>(
    API_ENDPOINTS.PRODUCTS.LIST,
    { params },
  );
  return response.data.data!;
}

async function getProductById(id: string): Promise<ProductDetailResponse> {
  const response = await api.get<ApiResponse<ProductDetailResponse>>(
    API_ENDPOINTS.PRODUCTS.DETAIL(id),
  );
  return response.data.data!;
}

export const productService = {
  getActiveProducts,
  getProductById,
};
