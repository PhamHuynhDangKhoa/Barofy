import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { ProductSummaryResponse, ProductDetailResponse } from "@/types/product";

async function getActiveProducts(): Promise<ProductSummaryResponse[]> {
  const response = await api.get<ApiResponse<ProductSummaryResponse[]>>(
    API_ENDPOINTS.PRODUCTS.LIST,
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
