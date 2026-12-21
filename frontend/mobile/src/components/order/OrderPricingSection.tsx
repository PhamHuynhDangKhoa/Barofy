import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OrderPricingResponse } from "@/types/order";
import { formatVND } from "@/utils/format";

export interface OrderPricingSectionProps {
  pricing: OrderPricingResponse;
}

export function OrderPricingSection({ pricing }: OrderPricingSectionProps) {
  const isFreeShipping = pricing.shippingFee === 0;

  return (
    <View className="mb-5">
      {/* Floating Header */}
      <View className="mb-2.5 flex-row items-center gap-1.5">
        <Ionicons name="receipt-outline" size={14} color="#1DB954" />
        <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Chi tiết thanh toán
        </Text>
      </View>

      {/* Content Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        {/* Merchandise Subtotal */}
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-sm text-zinc-400">Tiền hàng</Text>
          <Text className="text-sm font-semibold text-white">
            {formatVND(pricing.subtotalAmount)}
          </Text>
        </View>

        {/* Shipping Fee */}
        <View className="mb-3 flex-row items-center justify-between">
          <View className="flex-row items-center gap-1.5">
            <Text className="text-sm text-zinc-400">Phí vận chuyển</Text>
            {isFreeShipping && (
              <View className="rounded-full border border-primary/30 bg-primary/20 px-2 py-0.5">
                <Text className="text-[10px] font-bold text-primary">Miễn phí ship</Text>
              </View>
            )}
          </View>
          <Text className="text-sm font-semibold text-white">
            {isFreeShipping ? "0\u00A0₫" : formatVND(pricing.shippingFee)}
          </Text>
        </View>

        {/* Estimated VAT (7%) */}
        <View className="mb-4 flex-row items-center justify-between">
          <Text className="text-sm text-zinc-400">Thuế VAT dự kiến (7%)</Text>
          <Text className="text-sm font-semibold text-white">{formatVND(pricing.taxAmount)}</Text>
        </View>

        {/* Total Bill */}
        <View className="flex-row items-center justify-between border-t border-white/10 pt-3">
          <Text className="text-base font-bold text-white">Tổng thanh toán</Text>
          <Text className="text-lg font-black tracking-tight text-primary">
            {formatVND(pricing.totalAmount)}
          </Text>
        </View>
      </View>
    </View>
  );
}
