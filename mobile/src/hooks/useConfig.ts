import { configService } from "@/services/config";
import { PricingConfigResponse } from "@/types/config";
import { useQuery } from "@tanstack/react-query";

export const CONFIG_QUERY_KEY = ["configs"] as const;

export const DEFAULT_PRICING_CONFIG: PricingConfigResponse = {
  vatRate: 0.07,
  freeShippingThreshold: 2000000,
  discountedShippingThreshold: 1000000,
  baseShippingFee: 30000,
  discountedShippingFee: 15000,
};

export function usePricingConfig() {
  const query = useQuery({
    queryKey: [...CONFIG_QUERY_KEY, "pricing"] as const,
    queryFn: () => configService.getPricingConfig(),
    staleTime: 1000 * 60 * 60 * 24, // 24 Hours
  });

  return {
    config: query.data ?? DEFAULT_PRICING_CONFIG,
    isLoading: query.isLoading,
  };
}
