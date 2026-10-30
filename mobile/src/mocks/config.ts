import { PricingConfigResponse } from "@/types/config";

export const MOCK_PRICING_CONFIG: PricingConfigResponse = {
  vatRate: 0.07,
  freeShippingThreshold: 2000000,
  discountedShippingThreshold: 1000000,
  baseShippingFee: 30000,
  discountedShippingFee: 15000,
};
