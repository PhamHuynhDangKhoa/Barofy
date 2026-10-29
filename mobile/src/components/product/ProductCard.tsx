import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { ProductSummaryResponse } from "@/types/product";
import { formatVND } from "@/utils/format";

interface ProductCardProps {
  product: ProductSummaryResponse;
  onPress?: () => void;
  onWishlistPress?: () => void;
  onCartPress?: () => void;
  isWishlisted?: boolean;
}

export function ProductCard({
  product,
  onPress,
  onWishlistPress,
  onCartPress,
  isWishlisted = false,
}: ProductCardProps) {
  const isOutOfStock = product.stock <= 0;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      className="mb-3.5 flex-1 overflow-hidden rounded-2xl border border-white/15 bg-surface shadow-sm"
    >
      {/* Product Image Box */}
      <View className="bg-card relative aspect-square w-full">
        <Image
          source={{ uri: product.imageUrl }}
          contentFit="cover"
          transition={200}
          className="h-full w-full"
        />

        {/* Category Pill Tag */}
        <View className="absolute left-2.5 top-2.5 rounded-md border border-white/20 bg-black/60 px-2 py-0.5">
          <Text className="text-[10px] font-bold uppercase tracking-wider text-white">
            {product.category.name}
          </Text>
        </View>

        {/* Wishlist Heart Icon Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onWishlistPress}
          className="absolute right-2.5 top-2.5 h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-black/50"
        >
          <Ionicons
            name={isWishlisted ? "heart" : "heart-outline"}
            size={16}
            color={isWishlisted ? "#1DB954" : "#FFFFFF"}
          />
        </TouchableOpacity>

        {/* Sold Out Overlay */}
        {isOutOfStock ? (
          <View className="absolute inset-0 items-center justify-center bg-black/70">
            <View className="rounded-full border border-red-500/40 bg-black/90 px-3 py-1">
              <Text className="text-[11px] font-black tracking-widest text-red-500">SOLD OUT</Text>
            </View>
          </View>
        ) : null}
      </View>

      {/* Product Details */}
      <View className="p-3">
        {/* Name */}
        <Text numberOfLines={1} className="text-sm font-bold tracking-tight text-white">
          {product.name}
        </Text>

        {/* Rating & Reviews */}
        <View className="mt-1 flex-row items-center gap-1">
          {product.averageRating > 0 ? (
            <>
              <Ionicons name="star" size={11} color="#FFC107" />
              <Text className="text-xs font-semibold text-zinc-300">
                {product.averageRating.toFixed(1)}
              </Text>
              <Text className="text-[11px] text-zinc-500">({product.totalReviews})</Text>
            </>
          ) : (
            <View className="rounded bg-primary/15 px-1.5 py-0.5">
              <Text className="text-[10px] font-bold text-primary">NEW</Text>
            </View>
          )}
        </View>

        {/* Price & Quick Add to Cart Button */}
        <View className="mt-2.5 flex-row items-center justify-between">
          <Text className="text-base font-extrabold text-primary">{formatVND(product.price)}</Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCartPress}
            disabled={isOutOfStock}
            className={`h-8 w-8 items-center justify-center rounded-full ${
              isOutOfStock ? "bg-zinc-800 opacity-40" : "bg-primary shadow-sm"
            }`}
          >
            <Ionicons name="bag-add" size={15} color={isOutOfStock ? "#71717A" : "#000000"} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
