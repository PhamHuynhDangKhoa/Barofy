import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { PricingConfigResponse } from "@/types/config";
import { formatVND } from "@/utils/format";

interface CartSummaryProps {
  selectedCount: number;
  subtotal: number;
  config: PricingConfigResponse;
  onCheckout?: () => void;
}

export function CartSummary({ selectedCount, subtotal, config, onCheckout }: CartSummaryProps) {
  const isCheckoutDisabled = selectedCount === 0;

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
      return <Text className="text-xs text-zinc-400">Select items to unlock shipping perks</Text>;
    }
    if (isFreeShipping) {
      return (
        <Text className="text-xs text-zinc-300">
          <Text className="font-bold text-primary">100% Free Shipping Unlocked!</Text> (Saved{" "}
          {formatVND(config.baseShippingFee)})
        </Text>
      );
    }
    if (isDiscountedShipping) {
      const remaining = config.freeShippingThreshold - subtotal;
      return (
        <Text className="text-xs text-zinc-300">
          50% Ship off! Add <Text className="font-bold text-white">{formatVND(remaining)}</Text> for{" "}
          <Text className="font-bold text-primary">Free Ship</Text>
        </Text>
      );
    }
    const remaining = config.discountedShippingThreshold - subtotal;
    return (
      <Text className="text-xs text-zinc-300">
        Add <Text className="font-bold text-white">{formatVND(remaining)}</Text> for{" "}
        <Text className="font-bold text-primary">50% off shipping</Text>
      </Text>
    );
  };

  return (
    <View className="mb-6 rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
      <Text className="text-sm font-bold uppercase tracking-wider text-white">Order Summary</Text>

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
          <Text className="text-xs text-zinc-400">Subtotal ({selectedCount} items)</Text>
          <Text className="text-xs font-semibold text-white">{formatVND(subtotal)}</Text>
        </View>

        {/* Estimated Shipping */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-zinc-400">Estimated Shipping</Text>
          <Text
            className={`text-xs font-semibold ${isFreeShipping ? "text-primary" : "text-white"}`}
          >
            {selectedCount === 0 ? "0\u00A0₫" : isFreeShipping ? "FREE" : formatVND(shippingFee)}
          </Text>
        </View>

        {/* Estimated VAT */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-zinc-400">Estimated VAT ({vatPercentage}%)</Text>
          <Text className="text-xs font-semibold text-white">{formatVND(taxAmount)}</Text>
        </View>

        {/* Divider */}
        <View className="my-1.5 h-px bg-white/10" />

        {/* Total Amount */}
        <View className="flex-row items-center justify-between">
          <Text className="text-sm font-bold text-white">Total Amount</Text>
          <Text className="text-xl font-black text-primary">{formatVND(totalAmount)}</Text>
        </View>
      </View>

      {/* Checkout CTA */}
      <TouchableOpacity
        onPress={onCheckout}
        disabled={isCheckoutDisabled}
        activeOpacity={0.85}
        className={`mt-5 flex-row items-center justify-center gap-2 rounded-full py-4 shadow-md ${
          isCheckoutDisabled ? "bg-zinc-800" : "bg-primary"
        }`}
      >
        <Text
          className={`text-sm font-black tracking-wide ${
            isCheckoutDisabled ? "text-zinc-500" : "text-black"
          }`}
        >
          {selectedCount > 0
            ? `Proceed to Checkout (${selectedCount})`
            : "Select Items to Checkout"}
        </Text>
        <Ionicons
          name="arrow-forward"
          size={17}
          color={isCheckoutDisabled ? "#71717A" : "#000000"}
        />
      </TouchableOpacity>

      {/* Trust Guarantees */}
      <View className="mt-4 flex-row items-center justify-around border-t border-white/5 pt-3">
        <View className="flex-row items-center gap-1">
          <Ionicons name="lock-closed-outline" size={12} color="#1DB954" />
          <Text className="text-[10px] text-zinc-400">100% Secure</Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Ionicons name="flash-outline" size={12} color="#1DB954" />
          <Text className="text-[10px] text-zinc-400">Fast Dispatch</Text>
        </View>
        <View className="flex-row items-center gap-1">
          <Ionicons name="refresh-outline" size={12} color="#1DB954" />
          <Text className="text-[10px] text-zinc-400">7-Day Return</Text>
        </View>
      </View>
    </View>
  );
}
