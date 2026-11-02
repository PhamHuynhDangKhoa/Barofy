import React, { useState } from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";

interface ProductBottomBarProps {
  maxStock: number;
  onAddToCart: (quantity: number) => void;
}

export function ProductBottomBar({ maxStock, onAddToCart }: ProductBottomBarProps) {
  const insets = useSafeAreaInsets();
  const [quantity, setQuantity] = useState(1);

  const isOutOfStock = maxStock <= 0;
  const displayQuantity = isOutOfStock ? 0 : quantity;

  const handleDecrease = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncrease = () => {
    if (quantity < maxStock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    onAddToCart(quantity);
  };

  return (
    <View
      style={{
        paddingBottom: Math.max(insets.bottom, 16),
        backgroundColor: THEME.colors.surface,
      }}
      className="absolute bottom-0 left-0 right-0 border-t border-white/10 px-5 pt-3.5 shadow-2xl"
    >
      <View className="flex-row items-center gap-3">
        {/* Quantity Selector */}
        <View className="bg-card flex-row items-center rounded-full border border-white/20 px-2 py-1">
          <TouchableOpacity
            onPress={handleDecrease}
            disabled={quantity <= 1 || isOutOfStock}
            activeOpacity={0.7}
            accessibilityLabel="Decrease quantity"
            className={`h-9 w-9 items-center justify-center rounded-full ${
              quantity <= 1 || isOutOfStock ? "opacity-30" : "bg-white/10"
            }`}
          >
            <Ionicons name="remove" size={18} color="#FFFFFF" />
          </TouchableOpacity>

          <Text className="w-8 text-center text-base font-bold text-white">{displayQuantity}</Text>

          <TouchableOpacity
            onPress={handleIncrease}
            disabled={isOutOfStock || quantity >= maxStock}
            activeOpacity={0.7}
            accessibilityLabel="Increase quantity"
            className={`h-9 w-9 items-center justify-center rounded-full ${
              isOutOfStock || quantity >= maxStock ? "opacity-30" : "bg-white/10"
            }`}
          >
            <Ionicons name="add" size={18} color="#FFFFFF" />
          </TouchableOpacity>
        </View>

        {/* Add to Cart Button */}
        <TouchableOpacity
          onPress={handleAddToCart}
          disabled={isOutOfStock}
          activeOpacity={0.85}
          className={`flex-1 flex-row items-center justify-center gap-2 rounded-full py-3.5 shadow-md ${
            isOutOfStock ? "bg-zinc-800" : "bg-primary"
          }`}
        >
          <Ionicons
            name={isOutOfStock ? "close-circle-outline" : "bag-handle-outline"}
            size={19}
            color={isOutOfStock ? "#71717A" : "#000000"}
          />
          <Text
            className={`text-sm font-black tracking-wide ${
              isOutOfStock ? "text-zinc-500" : "text-black"
            }`}
          >
            {isOutOfStock ? "Out of Stock" : "Add to Cart"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
