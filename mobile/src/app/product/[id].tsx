import React, { useMemo } from "react";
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
import { useProductDetail } from "@/hooks/useProductDetail";
import { useProducts } from "@/hooks/useProducts";
import { ProductImageGallery } from "@/components/product/ProductImageGallery";
import { ProductPerks } from "@/components/product/ProductPerks";
import { SimilarProducts } from "@/components/product/SimilarProducts";
import { ProductBottomBar } from "@/components/product/ProductBottomBar";
import { BrandFooter } from "@/components/common/BrandFooter";
import { formatVND } from "@/utils/format";
import { executeWithAuth } from "@/utils/auth";
import { useAddToCart } from "@/hooks/useCart";
import { useIsWishlisted, useToggleWishlist } from "@/hooks/useWishlist";

export default function ProductDetailScreen() {
  // Route Params & Navigation
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  // Server State
  const { data: product, isLoading, isError, refetch, isRefetching } = useProductDetail(id);
  const categoryId = product?.category?.id;
  const { data: categoryProducts = [] } = useProducts(
    categoryId ? { categoryId } : undefined,
    undefined,
    { enabled: Boolean(categoryId) },
  );

  // Client Wishlist State
  const isWishlisted = useIsWishlisted(id);
  const { toggleWishlist, isPending: isTogglingWishlist } = useToggleWishlist();

  // Derived State
  const isOutOfStock = !product || product.stock <= 0;

  const similarProducts = useMemo(() => {
    if (!product) return [];
    return categoryProducts.filter((p) => p.id !== product.id).slice(0, 6);
  }, [categoryProducts, product]);

  // Handlers
  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  const { addToCart, isPending } = useAddToCart();

  const handleAddToCart = (qty: number) => {
    if (!product || isOutOfStock) return;

    executeWithAuth(() => {
      addToCart({ productId: product.id, quantity: qty });
    }, "Sign in to add items to your bag. Tap here to login.");
  };

  const handleToggleWishlist = () => {
    if (!product) return;

    executeWithAuth(() => {
      toggleWishlist(product.id);
    }, "Sign in to save items to your wishlist. Tap here to login.");
  };

  // 6. Early Returns: Loading & 404 Not Found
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
          onPress={handleGoBack}
          activeOpacity={0.8}
          className="mt-6 rounded-full bg-primary px-6 py-3"
        >
          <Text className="text-sm font-bold text-black">Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  // 7. Main Screen Render
  return (
    <View className="flex-1 bg-background">
      {/* Floating Top Navigation Bar */}
      <View
        style={{ paddingTop: insets.top + 8 }}
        className="absolute left-0 right-0 top-0 z-20 flex-row items-center justify-between px-4"
      >
        {/* Back Button */}
        <TouchableOpacity
          onPress={handleGoBack}
          activeOpacity={0.7}
          accessibilityLabel="Go back"
          className="h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 shadow-md backdrop-blur-md"
        >
          <Ionicons name="chevron-back" size={22} color="#FFFFFF" />
        </TouchableOpacity>

        {/* Right Actions: Wishlist & Cart */}
        <View className="flex-row items-center gap-2.5">
          <TouchableOpacity
            onPress={handleToggleWishlist}
            disabled={isTogglingWishlist}
            activeOpacity={0.7}
            accessibilityLabel="Toggle wishlist"
            className="h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/60 shadow-md backdrop-blur-md"
          >
            {isTogglingWishlist ? (
              <ActivityIndicator size={16} color="#1DB954" />
            ) : (
              <Ionicons
                name={isWishlisted ? "heart" : "heart-outline"}
                size={20}
                color={isWishlisted ? "#1DB954" : "#FFFFFF"}
              />
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push("/(tabs)/cart")}
            activeOpacity={0.7}
            accessibilityLabel="Open cart"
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
                {Number(product.averageRating || 0).toFixed(1)}
              </Text>
              <Text className="text-xs text-zinc-400">({product.totalReviews || 0} reviews)</Text>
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
      <ProductBottomBar
        maxStock={product.stock}
        onAddToCart={handleAddToCart}
        isLoading={isPending}
      />
    </View>
  );
}
