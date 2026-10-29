import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ScreenHeader } from "@/components/common/ScreenHeader";
import { ExploreSearchBar } from "@/components/explore/ExploreSearchBar";
import { CategoryChipList } from "@/components/explore/CategoryChipList";
import { ProductCard } from "@/components/product/ProductCard";
import { ExploreFilterModal } from "@/components/explore/ExploreFilterModal";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";

export default function ExploreScreen() {
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [selectedSort, setSelectedSort] = useState("featured");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(0);

  const { data: categories = [] } = useCategories();
  const {
    data: products = [],
    isLoading: isProductsLoading,
    isRefetching,
    refetch,
  } = useProducts();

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
        {/* Screen Header */}
        <ScreenHeader title="Explore" subtitle="Streetwear collections & latest drops" />

        {/* Search Input Bar */}
        <View className="px-4">
          <ExploreSearchBar value="" onChangeText={() => {}} onClear={() => {}} />
        </View>

        {/* Horizontal Category Chips */}
        <CategoryChipList
          categories={categories}
          selectedCategoryId="ALL"
          onSelectCategory={() => {}}
        />

        {/* Status Count & Filter / Sort Button */}
        <View className="mb-3 mt-3 flex-row items-center justify-between px-4">
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            {products.length} Items Found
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

        {/* 2-Column Product Grid (From API) */}
        {isProductsLoading ? (
          <View className="items-center justify-center py-20">
            <ActivityIndicator size="large" color="#1DB954" />
            <Text className="mt-3 text-xs font-semibold text-zinc-400">
              Fetching latest streetwear drops...
            </Text>
          </View>
        ) : products.length === 0 ? (
          <View className="items-center justify-center px-4 py-20">
            <Ionicons name="cube-outline" size={48} color="#52525B" />
            <Text className="mt-3 text-sm font-bold text-zinc-300">No products available</Text>
            <Text className="mt-1 text-center text-xs text-zinc-500">
              There are currently no items in stock. Pull down to refresh.
            </Text>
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
