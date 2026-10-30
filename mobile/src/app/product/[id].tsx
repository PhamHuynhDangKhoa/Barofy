import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useProducts } from "@/hooks/useProducts";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ProductPerks } from "@/components/product/ProductPerks";
import { SimilarProducts } from "@/components/product/SimilarProducts";
import { BrandFooter } from "@/components/common/BrandFooter";
import { formatVND } from "@/utils/format";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const { data: product, isLoading, isError, refetch, isRefetching } = useProductDetail(id || "");
  const { data: allProducts } = useProducts();

  const similarProducts = useMemo(() => {
    if (!allProducts || !product) return [];
    return allProducts
      .filter((p) => p.category?.id === product.category?.id && p.id !== product.id)
      .slice(0, 6);
  }, [allProducts, product]);

  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const isOutOfStock = !product || product.stock <= 0;

  const handleDecreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity((prev) => prev - 1);
    }
  };

  const handleIncreaseQuantity = () => {
    if (product && quantity < product.stock) {
      setQuantity((prev) => prev + 1);
    }
  };

  const handleAddToCart = () => {
    if (!product || isOutOfStock) return;
    Toast.show({
      type: "success",
      text1: "Added to Bag",
      text2: `${quantity}x ${product.name}`,
    });
  };

  const handleToggleWishlist = () => {
    const nextState = !isWishlisted;
    setIsWishlisted(nextState);
    Toast.show({
      type: "info",
      text1: nextState ? "Added to Wishlist" : "Removed from Wishlist",
      text2: product?.name,
    });
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" color="#1DB954" />
        <Text className="mt-3 text-xs uppercase tracking-wider text-zinc-400">Loading Drop...</Text>
      </View>
    );
  }

  if (isError || !product) {
    return (
      <View className="flex-1 items-center justify-center bg-background px-6">
        <View className="bg-card h-16 w-16 items-center justify-center rounded-full border border-white/10">
          <Ionicons name="alert-circle-outline" size={32} color="#EF4444" />
        </View>
        <Text className="mt-4 text-lg font-bold text-white">Product Not Found</Text>
        <Text className="mt-1 text-center text-sm text-zinc-400">
          This drop might have ended or is no longer available.
        </Text>
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.8}
          className="mt-6 rounded-full bg-primary px-6 py-3"
        >
          <Text className="text-sm font-bold text-black">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-background">
      {/* Floating Top Navigation Bar */}
      <View
        style={{ paddingTop: insets.top + 8 }}
        className="absolute left-0 right-0 top-0 z-20 flex-row items-center justify-between px-4"
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          activeOpacity={0.7}
          className="h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 shadow-md backdrop-blur-md"
        >
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Right Actions: Wishlist & Cart */}
        <View className="flex-row items-center gap-2.5">
          <TouchableOpacity
            onPress={handleToggleWishlist}
            activeOpacity={0.7}
            className="h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 shadow-md backdrop-blur-md"
          >
            <Ionicons
              name={isWishlisted ? "heart" : "heart-outline"}
              size={20}
              color={isWishlisted ? "#1DB954" : "#FFFFFF"}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/(tabs)/cart")}
            activeOpacity={0.7}
            className="h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 shadow-md backdrop-blur-md"
          >
            <Ionicons name="bag-handle-outline" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Main Content ScrollView */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={() => {
              refetch();
            }}
            tintColor="#1DB954"
            colors={["#1DB954"]}
          />
        }
      >
        {/* Image Gallery */}
        <ProductImageGallery imageUrls={product.imageUrls} />

        {/* Product Details Section */}
        <View className="px-5 pt-5">
          {/* Category Chip & Stock Status */}
          <View className="flex-row items-center justify-between">
            <View className="rounded-md border border-white/20 bg-surface px-2.5 py-1">
              <Text className="text-[11px] font-bold uppercase tracking-wider text-primary">
                {product.category?.name || "Streetwear"}
              </Text>
            </View>

            <View className="flex-row items-center gap-1.5">
              <View
                className={`h-2 w-2 rounded-full ${isOutOfStock ? "bg-red-500" : "bg-primary"}`}
              />
              <Text
                className={`text-xs font-semibold ${
                  isOutOfStock ? "text-red-400" : "text-zinc-300"
                }`}
              >
                {isOutOfStock ? "Out of Stock" : `In Stock: ${product.stock}`}
              </Text>
            </View>
          </View>

          {/* Product Name */}
          <Text className="mt-3 text-2xl font-black tracking-tight text-white">{product.name}</Text>

          {/* Price & Rating Row */}
          <View className="mt-3 flex-row items-baseline justify-between gap-3">
            <Text
              numberOfLines={1}
              className="flex-1 text-2xl font-black tracking-tight text-primary"
            >
              {formatVND(product.price)}
            </Text>

            <View className="flex-row items-center gap-1">
              <Ionicons name="star" size={15} color="#1DB954" />
              <Text className="text-sm font-bold text-white">
                {Number(product.averageRating).toFixed(1)}
              </Text>
              <Text className="text-xs text-zinc-400">({product.totalReviews} reviews)</Text>
            </View>
          </View>

          {/* Divider */}
          <View className="my-5 h-px bg-white/10" />

          {/* Streetwear Perks */}
          <ProductPerks />

          {/* Divider */}
          <View className="my-5 h-px bg-white/10" />

          {/* Product Description */}
          <View>
            <Text className="text-xs font-bold uppercase tracking-wider text-white">
              Product Description
            </Text>
            <Text className="mt-2.5 text-sm leading-6 text-zinc-300">
              {product.description || "No description available for this item."}
            </Text>
          </View>
        </View>

        {/* Similar Drops */}
        <SimilarProducts products={similarProducts} categoryName={product.category?.name} />

        {/* Minimalist Brand Footer */}
        <View className="px-5">
          <BrandFooter />
        </View>
      </ScrollView>

      {/* Sticky Bottom Action Bar */}
      <View
        style={{ paddingBottom: Math.max(insets.bottom, 16) }}
        className="absolute bottom-0 left-0 right-0 border-t border-white/15 bg-surface/95 px-5 pt-3.5 shadow-lg backdrop-blur-lg"
      >
        <View className="flex-row items-center gap-3">
          {/* Quantity Selector */}
          <View className="bg-card flex-row items-center rounded-full border border-white/20 px-2 py-1">
            <TouchableOpacity
              onPress={handleDecreaseQuantity}
              disabled={quantity <= 1 || isOutOfStock}
              activeOpacity={0.7}
              className={`h-9 w-9 items-center justify-center rounded-full ${
                quantity <= 1 || isOutOfStock ? "opacity-30" : "bg-white/10"
              }`}
            >
              <Ionicons name="remove" size={18} color="#FFFFFF" />
            </TouchableOpacity>

            <Text className="w-8 text-center text-base font-bold text-white">{quantity}</Text>

            <TouchableOpacity
              onPress={handleIncreaseQuantity}
              disabled={isOutOfStock || quantity >= product.stock}
              activeOpacity={0.7}
              className={`h-9 w-9 items-center justify-center rounded-full ${
                isOutOfStock || quantity >= product.stock ? "opacity-30" : "bg-white/10"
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
              {isOutOfStock ? "Out of Stock" : "Add to Bag"}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}
