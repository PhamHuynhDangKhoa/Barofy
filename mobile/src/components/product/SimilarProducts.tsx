import React from "react";
import { View, Text, ScrollView } from "react-native";
import { ProductSummaryResponse } from "@/types/product";
import { ProductCard } from "@/components/product/ProductCard";

interface SimilarProductsProps {
  products: ProductSummaryResponse[];
  categoryName?: string;
}

export function SimilarProducts({ products, categoryName }: SimilarProductsProps) {
  if (!products || products.length === 0) return null;

  return (
    <View className="mt-8">
      {/* Section Header */}
      <View className="mb-3 px-5">
        <Text className="text-base font-bold uppercase tracking-wider text-white">
          Similar Drops
        </Text>
        <Text className="text-xs text-zinc-400">More from {categoryName || "this collection"}</Text>
      </View>

      {/* Horizontal Scroll List */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}
      >
        {products.map((item) => (
          <View key={item.id} className="w-40">
            <ProductCard product={item} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}
