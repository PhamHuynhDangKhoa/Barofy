import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { ExploreSearchBar } from "@/components/explore/ExploreSearchBar";
import { CategoryChipList } from "@/components/explore/CategoryChipList";
import { ProductCard } from "@/components/product/ProductCard";
import { ExploreFilterModal } from "@/components/explore/ExploreFilterModal";
import { MOCK_EXPLORE_CATEGORIES, MOCK_EXPLORE_PRODUCTS } from "@/mocks/explore";

export default function ExploreScreen() {
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState("featured");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

  const hasActiveFilter = selectedSort !== "featured" || minPrice > 0 || maxPrice > 0;

  const handlePriceChange = (min: number, max: number) => {
    setMinPrice(min);
    setMaxPrice(max);
  };

  const handleResetFilters = () => {
    setSelectedSort("featured");
    setMinPrice(0);
    setMaxPrice(0);
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
        className="flex-1"
      >
        {/* Screen Header */}
        <ScreenHeader title="Explore" subtitle="Streetwear collections & latest drops" />

        {/* Search Input Bar (Pure UI) */}
        <View className="px-4">
          <ExploreSearchBar value="" onChangeText={() => {}} onClear={() => {}} />
        </View>

        {/* Horizontal Category Chips (Pure UI) */}
        <CategoryChipList
          categories={MOCK_EXPLORE_CATEGORIES}
          selectedCategoryId="ALL"
          onSelectCategory={() => {}}
        />

        {/* Status Count & Filter / Sort Button */}
        <View className="mb-3 mt-3 flex-row items-center justify-between px-4">
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            {MOCK_EXPLORE_PRODUCTS.length} Items Found
          </Text>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => setIsFilterModalVisible(true)}
            className="flex-row items-center gap-1.5 rounded-full border border-white/20 bg-surface px-3.5 py-1.5 shadow-sm"
          >
            <Ionicons name="options-outline" size={13} color="#1DB954" />
            <Text className="text-xs font-bold text-white">Filter & Sort</Text>
            {hasActiveFilter ? (
              <View className="h-1.5 w-1.5 rounded-full bg-primary" />
            ) : (
              <Ionicons name="chevron-down" size={12} color="#A1A1AA" />
            )}
          </TouchableOpacity>
        </View>

        {/* 2-Column Product Grid (Pure UI) */}
        <View className="flex-row flex-wrap px-2.5">
          {MOCK_EXPLORE_PRODUCTS.map((product) => (
            <View key={product.id} className="w-1/2 px-1.5">
              <ProductCard product={product} />
            </View>
          ))}
        </View>
      </ScrollView>

      {/* Filter & Sort Bottom Sheet Modal */}
      <ExploreFilterModal
        visible={isFilterModalVisible}
        onClose={() => setIsFilterModalVisible(false)}
        selectedSort={selectedSort}
        onSelectSort={setSelectedSort}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onPriceChange={handlePriceChange}
        onReset={handleResetFilters}
      />
    </SafeAreaView>
  );
}
