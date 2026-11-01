import { api } from "@/libs/axios";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { CategorySummaryResponse } from "@/types/category";

async function getActiveCategories(): Promise<CategorySummaryResponse[]> {
  const response = await api.get<ApiResponse<CategorySummaryResponse[]>>(
    API_ENDPOINTS.CATEGORIES.LIST,
  );
  return response.data.data!;
}

async function getCategoryById(id: string): Promise<CategorySummaryResponse> {
  const response = await api.get<ApiResponse<CategorySummaryResponse>>(
    API_ENDPOINTS.CATEGORIES.DETAIL(id),
  );
  return response.data.data!;
}

export const categoryService = {
  getActiveCategories,
  getCategoryById,
};
