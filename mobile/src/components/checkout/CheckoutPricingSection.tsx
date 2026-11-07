import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PricingConfigResponse } from "@/types/config";
import { formatVND } from "@/utils/format";
import { DEFAULT_PRICING_CONFIG } from "@/hooks/useConfig";

export interface CheckoutPricingSectionProps {
  subtotal: number;
  config?: PricingConfigResponse;
}

export function CheckoutPricingSection({
  subtotal,
  config = DEFAULT_PRICING_CONFIG,
}: CheckoutPricingSectionProps) {
  const isFreeShipping = subtotal >= config.freeShippingThreshold;
  const isDiscountedShipping = !isFreeShipping && subtotal >= config.discountedShippingThreshold;

  let shippingFee = 0;
  if (subtotal > 0) {
    if (isFreeShipping) {
      shippingFee = 0;
    } else if (isDiscountedShipping) {
      shippingFee = config.discountedShippingFee;
    } else {
      shippingFee = config.baseShippingFee;
    }
  }

  const vatPercentage = Math.round(config.vatRate * 100);
  const taxAmount = subtotal > 0 ? Math.round(subtotal * config.vatRate) : 0;
  const totalAmount = subtotal > 0 ? subtotal + shippingFee + taxAmount : 0;

  return (
    <View className="mb-5">
      {/* Floating Header */}
      <View className="mb-2.5 flex-row items-center gap-1.5">
        <Ionicons name="receipt-outline" size={14} color="#1DB954" />
        <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Payment Breakdown
        </Text>
      </View>

      {/* Content Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        {/* Merchandise Subtotal */}
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-sm text-zinc-400">Merchandise Subtotal</Text>
          <Text className="text-sm font-semibold text-white">{formatVND(subtotal)}</Text>
        </View>

        {/* Shipping Fee */}
        <View className="mb-3 flex-row items-center justify-between">
          <View className="flex-row items-center gap-1.5">
            <Text className="text-sm text-zinc-400">Shipping Fee</Text>
            {isFreeShipping && (
              <View className="rounded-full border border-primary/30 bg-primary/20 px-2 py-0.5">
                <Text className="text-[10px] font-bold text-primary">Free Ship</Text>
              </View>
            )}
            {isDiscountedShipping && (
              <View className="rounded-full border border-primary/30 bg-primary/20 px-2 py-0.5">
                <Text className="text-[10px] font-bold text-primary">Tier Promo (-50%)</Text>
              </View>
            )}
          </View>
          <Text
            className={`text-sm font-semibold ${isFreeShipping ? "text-primary" : "text-white"}`}
          >
            {isFreeShipping ? "FREE" : formatVND(shippingFee)}
          </Text>
        </View>

        {/* Tax Amount (VAT) */}
        <View className="mb-3.5 flex-row items-center justify-between">
          <Text className="text-sm text-zinc-400">Estimated VAT ({vatPercentage}%)</Text>
          <Text className="text-sm font-semibold text-white">{formatVND(taxAmount)}</Text>
        </View>

        {/* Divider & Total */}
        <View className="flex-row items-center justify-between border-t border-white/10 pt-3">
          <View>
            <Text className="text-sm font-bold text-white">Total Amount</Text>
            <Text className="text-[10px] text-zinc-500">VAT & shipping included</Text>
          </View>
          <Text className="text-xl font-black text-primary">{formatVND(totalAmount)}</Text>
        </View>
      </View>
    </View>
  );
}
