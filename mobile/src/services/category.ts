import { api } from "@/services/api";
import { API_ENDPOINTS } from "@/constants/api";
import { ApiResponse } from "@/types/api";
import { CategorySummaryResponse } from "@/types/category";

export const categoryService = {
  async getActiveCategories(): Promise<CategorySummaryResponse[]> {
    const response = await api.get<ApiResponse<CategorySummaryResponse[]>>(
      API_ENDPOINTS.CATEGORIES.LIST,
    );
    return response.data.data!;
  },

  async getCategoryById(id: string): Promise<CategorySummaryResponse> {
    const response = await api.get<ApiResponse<CategorySummaryResponse>>(
      API_ENDPOINTS.CATEGORIES.DETAIL(id),
    );
    return response.data.data!;
  },
};
