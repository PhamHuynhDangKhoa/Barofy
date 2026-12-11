import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PricingConfigResponse } from "@/types/config";
import { formatVND } from "@/utils/format";

interface CartSummaryProps {
  selectedCount: number;
  subtotal: number;
  config: PricingConfigResponse;
}

export function CartSummary({ selectedCount, subtotal, config }: CartSummaryProps) {
  const isFreeShipping = selectedCount > 0 && subtotal >= config.freeShippingThreshold;
  const isDiscountedShipping =
    selectedCount > 0 && !isFreeShipping && subtotal >= config.discountedShippingThreshold;

  let shippingFee = 0;
  if (selectedCount > 0) {
    if (isFreeShipping) {
      shippingFee = 0;
    } else if (isDiscountedShipping) {
      shippingFee = config.discountedShippingFee;
    } else {
      shippingFee = config.baseShippingFee;
    }
  }

  const vatPercentage = Math.round(config.vatRate * 100);
  const taxAmount = selectedCount > 0 ? Math.round(subtotal * config.vatRate) : 0;
  const totalAmount = selectedCount > 0 ? subtotal + shippingFee + taxAmount : 0;

  const progressPercent = Math.min(
    100,
    Math.max(0, (subtotal / config.freeShippingThreshold) * 100),
  );

  const renderShippingMessage = () => {
    if (selectedCount === 0 || subtotal === 0) {
      return <Text className="text-xs text-zinc-400">Chọn sản phẩm để nhận ưu đãi vận chuyển</Text>;
    }
    if (isFreeShipping) {
      return (
        <Text className="text-xs text-zinc-300">
          <Text className="font-bold text-primary">Đã mở khóa Miễn phí vận chuyển!</Text> (Tiết kiệm{" "}
          {formatVND(config.baseShippingFee)})
        </Text>
      );
    }
    if (isDiscountedShipping) {
      const remaining = config.freeShippingThreshold - subtotal;
      return (
        <Text className="text-xs text-zinc-300">
          Đã giảm 50% ship! Thêm{" "}
          <Text className="font-bold text-white">{formatVND(remaining)}</Text> để{" "}
          <Text className="font-bold text-primary">Miễn phí ship</Text>
        </Text>
      );
    }
    const remaining = config.discountedShippingThreshold - subtotal;
    return (
      <Text className="text-xs text-zinc-300">
        Thêm <Text className="font-bold text-white">{formatVND(remaining)}</Text> để{" "}
        <Text className="font-bold text-primary">giảm 50% phí ship</Text>
      </Text>
    );
  };

  return (
    <View className="mb-4 rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
      <Text className="text-sm font-bold uppercase tracking-wider text-white">
        Tóm tắt đơn hàng
      </Text>

      {/* Integrated Compact Free Shipping Tracker */}
      <View className="bg-card mt-3.5 rounded-xl border border-white/10 p-3">
        <View className="flex-row items-center gap-2">
          <Ionicons
            name={isFreeShipping ? "checkmark-circle" : "flash"}
            size={14}
            color="#1DB954"
          />
          <View className="flex-1">{renderShippingMessage()}</View>
        </View>

        {/* Progress Track */}
        <View className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
          <View
            style={{ width: `${progressPercent}%` }}
            className="h-full rounded-full bg-primary"
          />
        </View>

        {/* Milestone Labels */}
        <View className="mt-1.5 flex-row justify-between">
          <Text
            className={`text-[9px] font-semibold ${
              isDiscountedShipping || isFreeShipping ? "text-primary" : "text-zinc-500"
            }`}
          >
            {formatVND(config.discountedShippingThreshold)} (-50%)
          </Text>
          <Text
            className={`text-[9px] font-semibold ${
              isFreeShipping ? "text-primary" : "text-zinc-500"
            }`}
          >
            {formatVND(config.freeShippingThreshold)} (Freeship)
          </Text>
        </View>
      </View>

      {/* Full Transparent Pricing Breakdown */}
      <View className="mt-4 gap-2.5">
        {/* Subtotal */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-zinc-400">Tạm tính ({selectedCount} sản phẩm)</Text>
          <Text className="text-xs font-semibold text-white">{formatVND(subtotal)}</Text>
        </View>

        {/* Estimated Shipping */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-zinc-400">Phí vận chuyển dự kiến</Text>
          <Text
            className={`text-xs font-semibold ${isFreeShipping ? "text-primary" : "text-white"}`}
          >
            {selectedCount === 0
              ? "0\u00A0₫"
              : isFreeShipping
                ? "MIỄN PHÍ"
                : formatVND(shippingFee)}
          </Text>
        </View>

        {/* Estimated VAT */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-zinc-400">Thuế VAT dự kiến ({vatPercentage}%)</Text>
          <Text className="text-xs font-semibold text-white">{formatVND(taxAmount)}</Text>
        </View>

        {/* Divider */}
        <View className="my-1.5 h-px bg-white/10" />

        {/* Total Amount */}
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-bold text-white">Tổng cộng</Text>
          <Text className="text-xl font-black text-primary">{formatVND(totalAmount)}</Text>
        </View>
      </View>

      {/* Trust Guarantees */}
      <View className="mt-4 flex-row items-center justify-around border-t border-white/5 pt-3">
        <View className="flex-row items-center gap-1">
          <Ionicons name="lock-closed-outline" size={12} color="#1DB954" />
          <Text className="text-[10px] text-zinc-400">Bảo mật 100%</Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Ionicons name="flash-outline" size={12} color="#1DB954" />
          <Text className="text-[10px] text-zinc-400">Giao hàng nhanh</Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Ionicons name="refresh-outline" size={12} color="#1DB954" />
          <Text className="text-[10px] text-zinc-400">Đổi trả 7 ngày</Text>
        </View>
      </View>
    </View>
  );
}
