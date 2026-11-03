import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { ProductSummaryResponse } from "@/types/product";
import { formatVND } from "@/utils/format";
import { executeWithAuth } from "@/utils/auth";
import { useAddToCart } from "@/hooks/useCart";
import { useIsWishlisted, useToggleWishlist } from "@/hooks/useWishlist";

interface ProductCardProps {
  product: ProductSummaryResponse;
}

export function ProductCard({ product }: ProductCardProps) {
  const router = useRouter();

  const { addToCart, isPending } = useAddToCart();
  const isWishlisted = useIsWishlisted(product.id);
  const { toggleWishlist, isPending: isTogglingWishlist } = useToggleWishlist();

  const isOutOfStock = product.stock <= 0;

  const handleWishlistPress = () => {
    executeWithAuth(() => {
      toggleWishlist(product.id);
    }, "Sign in to save to your wishlist. Tap here to login.");
  };

  const handleCartPress = () => {
    if (isOutOfStock) return;

    executeWithAuth(() => {
      addToCart({ productId: product.id, quantity: 1 });
    }, "Sign in to add items to your bag. Tap here to login.");
  };

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push(`/product/${product.id}`)}
      className="mb-2.5 flex-1 overflow-hidden rounded-2xl border border-white/15 bg-surface shadow-sm"
    >
      {/* Product Image Box */}
      <View className="relative aspect-square w-full items-center justify-center overflow-hidden border-b border-white/10 bg-black/30">
        {product.imageUrl ? (
          <Image
            source={{ uri: product.imageUrl }}
            contentFit="contain"
            transition={200}
            style={{ width: "100%", height: "100%" }}
          />
        ) : null}

        {/* Category Pill Tag */}
        <View className="absolute left-2 top-2 rounded-md border border-white/20 bg-black/60 px-1.5 py-0.5">
          <Text className="text-[9px] font-bold uppercase tracking-wider text-white">
            {product.category.name}
          </Text>
        </View>

        {/* Wishlist Heart Icon Button */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleWishlistPress}
          disabled={isTogglingWishlist}
          className="absolute right-2 top-2 h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/60"
        >
          {isTogglingWishlist ? (
            <ActivityIndicator size={11} color="#1DB954" />
          ) : (
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={13}
              color={isWishlisted ? "#1DB954" : "#FFFFFF"}
            />
          )}
        </TouchableOpacity>

        {/* Out of Stock Overlay */}
        {isOutOfStock && (
          <View className="absolute inset-0 items-center justify-center bg-black/70">
            <View className="rounded-md border border-red-500/30 bg-red-950/80 px-2 py-0.5">
              <Text className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                Sold Out
              </Text>
            </View>
          </View>
        )}
      </View>

      {/* Product Information */}
      <View className="p-2.5">
        {/* Title */}
        <Text numberOfLines={1} className="text-xs font-bold tracking-tight text-white">
          {product.name}
        </Text>

        {/* Rating & Reviews */}
        <View className="mt-0.5 flex-row items-center gap-1">
          <Ionicons name="star" size={10} color="#FFC107" />
          <Text className="text-[11px] font-semibold text-zinc-300">
            {Number(product.averageRating).toFixed(1)}
          </Text>
          <Text className="text-[10px] text-zinc-500">({product.totalReviews})</Text>
        </View>

        {/* Price & Quick Add to Cart Button */}
        <View className="mt-1.5 flex-row items-center justify-between">
          <Text numberOfLines={1} className="mr-1.5 flex-1 text-sm font-black text-primary">
            {formatVND(product.price)}
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleCartPress}
            disabled={isOutOfStock || isPending}
            className={`h-7 w-7 items-center justify-center rounded-full ${
              isOutOfStock ? "bg-zinc-800 opacity-40" : "bg-primary shadow-sm"
            }`}
          >
            {isPending ? (
              <ActivityIndicator size={12} color="#000000" />
            ) : (
              <Ionicons name="bag-add" size={13} color={isOutOfStock ? "#71717A" : "#000000"} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}
