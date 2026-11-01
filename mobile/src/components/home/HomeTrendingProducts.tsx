import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { ProductSummaryResponse } from "@/types/product";
import { ProductCard } from "@/components/product/ProductCard";

interface HomeTrendingProductsProps {
  products: ProductSummaryResponse[];
  isLoading?: boolean;
  onSeeAllPress?: () => void;
}

export function HomeTrendingProducts({
  products,
  isLoading = false,
  onSeeAllPress,
}: HomeTrendingProductsProps) {
  return (
    <View className="mt-6">
      {/* Trending Drops Header */}
      <View className="mb-3 flex-row items-center justify-between px-4">
        <View>
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="flame" size={18} color="#1DB954" />
            <Text className="text-lg font-black tracking-tight text-white">Trending Drops</Text>
          </View>
          <Text className="mt-0.5 text-xs font-medium text-zinc-400">
            Fresh streetwear arrivals this week
          </Text>
        </View>

        {onSeeAllPress ? (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onSeeAllPress}
            className="flex-row items-center gap-1 rounded-full border border-white/15 bg-surface px-3 py-1"
          >
            <Text className="text-xs font-bold text-white">See All</Text>
            <Ionicons name="arrow-forward" size={12} color="#1DB954" />
          </TouchableOpacity>
        ) : null}
      </View>

      {/* Products Grid */}
      {isLoading ? (
        <View className="items-center justify-center py-12">
          <ActivityIndicator size="small" color="#1DB954" />
          <Text className="mt-2.5 text-xs font-semibold text-zinc-500">
            Loading latest drops...
          </Text>
        </View>
      ) : products.length === 0 ? (
        <View className="items-center justify-center py-8">
          <Text className="text-xs font-semibold text-zinc-500">No drops available</Text>
        </View>
      ) : (
        <View className="flex-row flex-wrap px-2.5">
          {products.map((product) => (
            <View key={product.id} className="w-1/2 px-1.5">
              <ProductCard product={product} />
            </View>
          ))}
        </View>
      )}
    </View>
  );
}
