export interface PricingConfigResponse {
  vatRate: number;
  freeShippingThreshold: number;
  discountedShippingThreshold: number;
  baseShippingFee: number;
  discountedShippingFee: number;
}
