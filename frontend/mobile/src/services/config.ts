import { API_ENDPOINTS } from "@/constants/api";
import { api } from "@/libs/axios";
import { ApiResponse } from "@/types/api";
import { PricingConfigResponse } from "@/types/config";

async function getPricingConfig(): Promise<PricingConfigResponse> {
  const response = await api.get<ApiResponse<PricingConfigResponse>>(API_ENDPOINTS.CONFIG.PRICING);
  return response.data.data!;
}

export const configService = {
  getPricingConfig,
};
