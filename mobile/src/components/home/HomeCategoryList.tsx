import React from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { CategorySummaryResponse } from "@/types/category";

interface HomeCategoryListProps {
  categories: CategorySummaryResponse[];
  isLoading?: boolean;
  onSeeAllPress?: () => void;
  onCategoryPress?: (category: CategorySummaryResponse) => void;
}

export function HomeCategoryList({
  categories,
  isLoading = false,
  onSeeAllPress,
  onCategoryPress,
}: HomeCategoryListProps) {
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

      {/* Content */}
      {isLoading ? (
        <View className="items-center justify-center py-8">
          <ActivityIndicator size="small" color="#1DB954" />
          <Text className="mt-2.5 text-xs font-semibold text-zinc-500">Loading collections...</Text>
        </View>
      ) : categories.length === 0 ? (
        <View className="items-center justify-center py-6">
          <Text className="text-xs font-semibold text-zinc-500">No collections available</Text>
        </View>
      ) : (
        /* Horizontal Square Poster Cards */
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16, gap: 12 }}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              activeOpacity={0.88}
              onPress={() => onCategoryPress?.(cat)}
              className="bg-card relative h-36 w-36 overflow-hidden rounded-2xl border border-white/15 shadow-md"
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

              {/* Dark Vignette Overlay for Crisp Readability */}
              <View className="absolute inset-0 bg-black/40" />

              {/* Bottom Label Box Inside Frame */}
              <View className="absolute inset-x-0 bottom-0 p-3">
                <Text numberOfLines={1} className="text-sm font-black tracking-tight text-white">
                  {cat.name}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
}
