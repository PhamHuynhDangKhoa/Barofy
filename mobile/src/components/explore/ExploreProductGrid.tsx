import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ProductSummaryResponse } from "@/types/product";
import { ProductCard } from "@/components/product/ProductCard";

interface ExploreProductGridProps {
  products: ProductSummaryResponse[];
  isLoading?: boolean;
  hasFilters?: boolean;
  onClearFilters?: () => void;
}

export function ExploreProductGrid({
  products,
  isLoading = false,
  hasFilters = false,
  onClearFilters,
}: ExploreProductGridProps) {
  if (isLoading) {
    return (
      <View className="items-center justify-center py-20">
        <ActivityIndicator size="large" color="#1DB954" />
        <Text className="mt-3 text-xs font-semibold text-zinc-400">
          Fetching latest streetwear drops...
        </Text>
      </View>
    );
  }

  if (products.length === 0) {
    if (hasFilters) {
      return (
        <View className="items-center justify-center px-4 py-16">
          <Ionicons name="filter-outline" size={44} color="#71717A" />
          <Text className="mt-3 text-sm font-bold text-zinc-300">No matching products</Text>
          <Text className="mt-1 text-center text-xs text-zinc-500">
            Try adjusting your search query, category, or price range.
          </Text>
          {onClearFilters ? (
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={onClearFilters}
              className="mt-4 rounded-full border border-primary/40 bg-primary/10 px-4 py-2"
            >
              <Text className="text-xs font-bold text-primary">Clear All Filters</Text>
            </TouchableOpacity>
          ) : null}
        </View>
      );
    }

    return (
      <View className="items-center justify-center px-4 py-20">
        <Ionicons name="cube-outline" size={48} color="#52525B" />
        <Text className="mt-3 text-sm font-bold text-zinc-300">No products available</Text>
        <Text className="mt-1 text-center text-xs text-zinc-500">
          There are currently no items in stock. Pull down to refresh.
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-row flex-wrap px-2.5">
      {products.map((product) => (
        <View key={product.id} className="w-1/2 px-1.5">
          <ProductCard product={product} />
        </View>
      ))}
    </View>
  );
}
