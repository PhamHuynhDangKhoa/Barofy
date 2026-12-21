import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse, PageResponse } from "@/types/api";
import {
  ProductSummaryResponse,
  ProductDetailResponse,
  ProductFilterParams,
  PaginationParams,
} from "@/types/product";

async function getActiveProducts(
  filter?: ProductFilterParams,
  pagination?: PaginationParams,
): Promise<PageResponse<ProductSummaryResponse>> {
  const response = await api.get<ApiResponse<PageResponse<ProductSummaryResponse>>>(
    API_ENDPOINTS.PRODUCTS.LIST,
    {
      params: {
        ...filter,
        ...pagination,
      },
    },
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
