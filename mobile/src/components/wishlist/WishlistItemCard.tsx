import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { WishlistItemResponse, WishlistProductResponse } from "@/types/wishlist";
import { formatVND } from "@/utils/format";
import { useAddToCart } from "@/hooks/useCart";
import { useRemoveFromWishlist } from "@/hooks/useWishlist";

// ============================================================================
// Local Card State Machine & Configuration
// ============================================================================
type WishlistCardStatus = "AVAILABLE" | "SOLD_OUT" | "UNAVAILABLE";

interface StatusConfig {
  buttonText: string;
  badgeText: string | null;
  badgeContainerStyle: string;
  badgeTextStyle: string;
  canBuy: boolean;
}

const STATUS_CONFIG: Record<WishlistCardStatus, StatusConfig> = {
  AVAILABLE: {
    buttonText: "Add to Cart",
    badgeText: null,
    badgeContainerStyle: "",
    badgeTextStyle: "",
    canBuy: true,
  },
  SOLD_OUT: {
    buttonText: "Sold Out",
    badgeText: "Sold Out",
    badgeContainerStyle: "border-red-500/30 bg-red-950/80",
    badgeTextStyle: "text-red-400",
    canBuy: false,
  },
  UNAVAILABLE: {
    buttonText: "Unavailable",
    badgeText: "Unavailable",
    badgeContainerStyle: "border-zinc-700/50 bg-zinc-900/80",
    badgeTextStyle: "text-zinc-400",
    canBuy: false,
  },
};

function getCardStatus(product: WishlistProductResponse): WishlistCardStatus {
  if (!product.isAvailable) return "UNAVAILABLE";
  if (product.stock <= 0) return "SOLD_OUT";
  return "AVAILABLE";
}

export interface WishlistItemCardProps {
  item: WishlistItemResponse;
}

export function WishlistItemCard({ item }: WishlistItemCardProps) {
  const router = useRouter();
  const { product } = item;

  // Add to cart mutation
  const { addToCart, isPending: isAddingToCart } = useAddToCart();

  // Remove from wishlist mutation (Instant Delete)
  const { removeItem, isPending: isRemoving } = useRemoveFromWishlist();

  // Single source of truth status derivation
  const status = getCardStatus(product);
  const config = STATUS_CONFIG[status];
  const isBusy = isRemoving || isAddingToCart;

  const handleRemove = () => {
    if (isBusy) return;
    removeItem(product.id);
  };

  const handleAddToCart = () => {
    if (!config.canBuy || isBusy) return;
    addToCart({ productId: product.id, quantity: 1 });
  };

  return (
    <View className="mb-3.5 overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-sm">
      {/* Product Image Box */}
      <View className="relative aspect-square w-full items-center justify-center overflow-hidden border-b border-white/10 bg-black/30">
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => router.push(`/product/${product.id}`)}
          className="h-full w-full"
        >
          {product.imageUrl ? (
            <Image
              source={{ uri: product.imageUrl }}
              contentFit="contain"
              transition={150}
              style={{ width: "100%", height: "100%" }}
            />
          ) : null}
        </TouchableOpacity>

        {/* Top-Left: Category Tag */}
        {product.category?.name ? (
          <View className="absolute left-2.5 top-2.5 rounded-md border border-white/20 bg-black/60 px-2 py-0.5 backdrop-blur-md">
            <Text className="text-[9px] font-bold uppercase tracking-wider text-white">
              {product.category.name}
            </Text>
          </View>
        ) : null}

        {/* Status Overlay on Image (Sold Out or Unavailable) */}
        {config.badgeText && (
          <View
            pointerEvents="none"
            className="absolute inset-0 items-center justify-center bg-black/75"
          >
            <View className={`rounded-md border px-2.5 py-1 ${config.badgeContainerStyle}`}>
              <Text
                className={`text-[10px] font-black uppercase tracking-widest ${config.badgeTextStyle}`}
              >
                {config.badgeText}
              </Text>
            </View>
          </View>
        )}

        {/* Top-Right: Wishlist Heart Button (Filled Green, taps to remove) */}
        <TouchableOpacity
          onPress={handleRemove}
          disabled={isBusy}
          activeOpacity={0.7}
          className="absolute right-2.5 top-2.5 z-10 h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/60 backdrop-blur-md"
          accessibilityLabel={`Remove ${product.name} from wishlist`}
        >
          {isRemoving ? (
            <ActivityIndicator size={11} color="#1DB954" />
          ) : (
            <Ionicons name="heart" size={13} color="#1DB954" />
          )}
        </TouchableOpacity>
      </View>

      {/* Product Information */}
      <View className="p-3">
        {/* Title */}
        <TouchableOpacity activeOpacity={0.7} onPress={() => router.push(`/product/${product.id}`)}>
          <Text
            numberOfLines={2}
            className="h-8 text-xs font-bold leading-4 tracking-tight text-white"
          >
            {product.name}
          </Text>
        </TouchableOpacity>

        {/* Price & Stock Row */}
        <View className="mt-1.5 flex-row items-center justify-between gap-1">
          <Text numberOfLines={1} className="text-sm font-black text-primary">
            {formatVND(product.price)}
          </Text>

          {status === "UNAVAILABLE" ? (
            <Text className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">
              Unavailable
            </Text>
          ) : status === "SOLD_OUT" ? (
            <Text className="text-[10px] font-bold uppercase tracking-wider text-red-400">
              Sold Out
            </Text>
          ) : product.stock <= 5 ? (
            <Text className="text-[10px] font-bold text-amber-400">
              ⚡ Only {product.stock} left
            </Text>
          ) : (
            <Text className="text-[10px] font-medium text-zinc-400">In stock: {product.stock}</Text>
          )}
        </View>

        {/* Quick Add to Cart Action Button */}
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={!config.canBuy || isBusy}
          onPress={handleAddToCart}
          className={`mt-2.5 flex-row items-center justify-center gap-1.5 rounded-xl py-2 ${
            !config.canBuy
              ? "border border-white/10 bg-white/5 opacity-40"
              : isBusy
                ? "bg-primary opacity-60"
                : "bg-primary shadow-sm"
          }`}
          accessibilityLabel={`Add ${product.name} to cart`}
        >
          {isAddingToCart ? (
            <ActivityIndicator size={12} color="#000000" />
          ) : (
            <>
              <Ionicons
                name="cart-outline"
                size={14}
                color={!config.canBuy ? "#71717A" : "#000000"}
              />
              <Text
                numberOfLines={1}
                className={`text-xs font-black tracking-wide ${
                  !config.canBuy ? "text-zinc-500" : "text-black"
                }`}
              >
                {config.buttonText}
              </Text>
            </>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}
