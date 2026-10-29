import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { CategorySummaryResponse } from "@/types/category";

interface HomeCategoryListProps {
  categories: CategorySummaryResponse[];
}

export function HomeCategoryList({ categories }: HomeCategoryListProps) {
  return (
    <View className="mt-5">
      {/* Section Title Row */}
      <View className="mb-3 flex-row items-center justify-between px-4">
        <View>
          <Text className="text-lg font-black tracking-tight text-white">Featured Collections</Text>
          <Text className="mt-0.5 text-xs font-medium text-zinc-400">
            Curated streetwear essentials
          </Text>
        </View>

        <TouchableOpacity activeOpacity={0.7} className="px-2 py-1">
          <Text className="text-xs font-bold text-primary">See All</Text>
        </TouchableOpacity>
      </View>

      {/* Horizontal Photo Cards */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
      >
        {categories.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            activeOpacity={0.85}
            className="bg-card relative h-44 w-32 overflow-hidden rounded-2xl border border-white/15 shadow-md"
          >
            {/* Category Photo */}
            {cat.imageUrl ? (
              <Image
                source={{ uri: cat.imageUrl }}
                style={{ width: "100%", height: "100%" }}
                contentFit="cover"
                transition={200}
              />
            ) : (
              <View className="h-full w-full bg-surface" />
            )}

            {/* Dark Vignette Overlay */}
            <View className="absolute inset-0 bg-black/40" />

            {/* Bottom Label Box */}
            <View className="absolute inset-x-0 bottom-0 p-3">
              <Text numberOfLines={1} className="text-sm font-extrabold tracking-tight text-white">
                {cat.name}
              </Text>
              <Text className="mt-0.5 text-[10px] font-semibold text-primary">View Drops</Text>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
}
