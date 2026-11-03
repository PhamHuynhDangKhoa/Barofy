import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { CartItemResponse } from "@/types/cart";
import { formatVND } from "@/utils/format";
import { useUpdateCartQuantity, useRemoveCartItem } from "@/hooks/useCart";

interface CartItemCardProps {
  item: CartItemResponse;
  isSelected: boolean;
  onToggleSelect: (itemId: string) => void;
}

export function CartItemCard({ item, isSelected, onToggleSelect }: CartItemCardProps) {
  const router = useRouter();
  const { product, quantity, isAvailable, subtotal } = item;

  const { updateQuantity, isPending: isUpdating } = useUpdateCartQuantity();
  const { removeItem, isPending: isRemoving } = useRemoveCartItem();

  const isSoldOut = product.stock <= 0;
  const isLowStock = isAvailable && product.stock <= 5;
  const isMaxStock = quantity >= product.stock;

  const handleIncrease = () => {
    if (quantity < product.stock && !isUpdating) {
      updateQuantity({ productId: product.id, quantity: quantity + 1 });
    }
  };

  const handleDecrease = () => {
    if (quantity > 1 && !isUpdating) {
      updateQuantity({ productId: product.id, quantity: quantity - 1 });
    }
  };

  const handleRemove = () => {
    if (!isRemoving) {
      removeItem(product.id);
    }
  };

  return (
    <View
      className={`mb-3 rounded-2xl border p-3.5 shadow-sm ${
        !isAvailable ? "border-white/5 bg-surface/50 opacity-50" : "border-white/10 bg-surface"
      }`}
    >
      <View className="flex-row items-center gap-3">
        {/* Checkbox (Disabled if not available) */}
        <TouchableOpacity
          disabled={!isAvailable}
          onPress={() => onToggleSelect(item.id)}
          activeOpacity={0.7}
          className={`h-5 w-5 items-center justify-center rounded-full border ${
            !isAvailable
              ? "border-zinc-700 bg-zinc-800/40"
              : isSelected
                ? "border-primary bg-primary"
                : "border-white/40 bg-transparent"
          }`}
        >
          {isSelected && isAvailable && <Ionicons name="checkmark" size={13} color="#000000" />}
        </TouchableOpacity>

        {/* Product Thumbnail */}
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push(`/product/${product.id}`)}
          className="bg-card relative h-24 w-24 overflow-hidden rounded-xl border border-white/10"
        >
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              transition={200}
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Ionicons name="shirt-outline" size={24} color="#52525B" />
            </View>
          )}

          {!isAvailable && (
            <View className="absolute inset-0 items-center justify-center bg-black/75">
              <Text className="text-[10px] font-black uppercase tracking-wider text-red-400">
                {isSoldOut ? "Sold Out" : "Unavailable"}
              </Text>
            </View>
          )}
        </TouchableOpacity>

        {/* Product Details */}
        <View className="h-24 flex-1 justify-between">
          {/* Top Row: Title & 1-Tap Delete */}
          <View>
            <View className="flex-row items-start justify-between gap-2">
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={() => router.push(`/product/${product.id}`)}
                className="flex-1"
              >
                <Text numberOfLines={1} className="text-sm font-bold text-white">
                  {product.name}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleRemove}
                disabled={isRemoving}
                activeOpacity={0.7}
                className={`rounded-full p-1 ${isRemoving ? "opacity-30" : ""}`}
                hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                accessibilityLabel="Remove item"
              >
                <Ionicons name="trash-outline" size={16} color="#71717A" />
              </TouchableOpacity>
            </View>

            {/* Unit Price */}
            <Text className="mt-0.5 text-xs text-zinc-400">{formatVND(product.price)}</Text>
          </View>

          {/* Bottom Row: Subtotal & (Stock Status + Quantity Stepper) */}
          <View className="flex-row items-center justify-between">
            {/* Subtotal directly */}
            <View>
              {quantity > 1 && (
                <Text className="text-[9px] font-medium uppercase tracking-wider text-zinc-500">
                  Total ({quantity}x)
                </Text>
              )}
              <Text
                className={`text-sm font-black ${
                  !isAvailable ? "text-zinc-500 line-through" : "text-primary"
                }`}
              >
                {formatVND(subtotal)}
              </Text>
            </View>

            {/* Right Group: Stock Status + Stepper */}
            <View className="flex-row items-center gap-2">
              {/* Stock Status Badge */}
              {!isAvailable ? (
                <View
                  className={`rounded-md border px-2 py-0.5 ${
                    isSoldOut
                      ? "border-red-500/25 bg-red-500/10"
                      : "border-zinc-700/50 bg-zinc-800/60"
                  }`}
                >
                  <Text
                    className={`text-[10px] font-bold ${
                      isSoldOut ? "uppercase tracking-wider text-red-400" : "text-zinc-400"
                    }`}
                  >
                    {isSoldOut ? "Sold Out" : "Unavailable"}
                  </Text>
                </View>
              ) : isLowStock ? (
                <View className="rounded-md border border-amber-500/25 bg-amber-500/10 px-2 py-0.5">
                  <Text className="text-[10px] font-bold text-amber-400">
                    ⚡ Only {product.stock} left
                  </Text>
                </View>
              ) : (
                <View className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5">
                  <Text className="text-[10px] font-bold text-zinc-300">
                    In stock: {product.stock}
                  </Text>
                </View>
              )}

              {/* Quantity Stepper */}
              {isAvailable ? (
                <View className="bg-card flex-row items-center rounded-full border border-white/15 px-1 py-0.5">
                  <TouchableOpacity
                    onPress={handleDecrease}
                    activeOpacity={0.7}
                    disabled={quantity <= 1 || isUpdating}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                    className={`h-6 w-6 items-center justify-center rounded-full ${
                      quantity <= 1 || isUpdating ? "opacity-30" : "bg-white/10"
                    }`}
                  >
                    <Ionicons name="remove" size={13} color="#FFFFFF" />
                  </TouchableOpacity>

                  <Text className="w-5 text-center text-xs font-bold text-white">{quantity}</Text>

                  <TouchableOpacity
                    onPress={handleIncrease}
                    activeOpacity={0.7}
                    disabled={isMaxStock || isUpdating}
                    hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
                    className={`h-6 w-6 items-center justify-center rounded-full ${
                      isMaxStock || isUpdating ? "opacity-30" : "bg-white/10"
                    }`}
                  >
                    <Ionicons name="add" size={13} color="#FFFFFF" />
                  </TouchableOpacity>
                </View>
              ) : null}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}
