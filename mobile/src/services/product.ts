import { api } from "@/services/api";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { ProductSummaryResponse, ProductDetailResponse } from "@/types/product";

export const productService = {
  async getActiveProducts(): Promise<ProductSummaryResponse[]> {
    const response = await api.get<ApiResponse<ProductSummaryResponse[]>>(
      API_ENDPOINTS.PRODUCTS.LIST,
    );
    return response.data.data!;
  },

  async getProductById(id: string): Promise<ProductDetailResponse> {
    const response = await api.get<ApiResponse<ProductDetailResponse>>(
      API_ENDPOINTS.PRODUCTS.DETAIL(id),
    );
    return response.data.data!;
  },
};
