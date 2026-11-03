import React from "react";
import { TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export interface CartCheckoutButtonProps {
  selectedCount: number;
  onCheckout: () => void;
  className?: string;
}

export function CartCheckoutButton({
  selectedCount,
  onCheckout,
  className = "",
}: CartCheckoutButtonProps) {
  const isCheckoutDisabled = selectedCount === 0;

  return (
    <TouchableOpacity
      onPress={onCheckout}
      disabled={isCheckoutDisabled}
      activeOpacity={0.85}
      className={`h-14 w-full flex-row items-center justify-center gap-2.5 rounded-full px-6 shadow-lg ${
        isCheckoutDisabled ? "bg-zinc-800" : "bg-primary"
      } ${className}`}
      accessibilityRole="button"
      accessibilityState={{ disabled: isCheckoutDisabled }}
      accessibilityLabel={`Proceed to checkout with ${selectedCount} items`}
    >
      <Text
        numberOfLines={1}
        className={`text-base font-black ${isCheckoutDisabled ? "text-zinc-500" : "text-black"}`}
      >
        {selectedCount > 0 ? `Proceed to Checkout (${selectedCount})` : "Select Items to Checkout"}
      </Text>
      <Ionicons name="arrow-forward" size={20} color={isCheckoutDisabled ? "#71717A" : "#000000"} />
    </TouchableOpacity>
  );
}
