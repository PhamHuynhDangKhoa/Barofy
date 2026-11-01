import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { ExploreSearchBar } from "@/components/explore/ExploreSearchBar";
import { CategoryChipList } from "@/components/explore/CategoryChipList";
import { ExploreProductGrid } from "@/components/explore/ExploreProductGrid";
import { ExploreFilterModal } from "@/components/explore/ExploreFilterModal";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { ExploreFilters, DEFAULT_EXPLORE_FILTERS, filterProducts } from "@/utils/filter";

export default function ExploreScreen() {
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);

  // Fetch data from backend
  const {
    data: categories = [],
    isRefetching: isCategoriesRefetching,
    refetch: refetchCategories,
  } = useCategories();

  const {
    data: products = [],
    isLoading: isProductsLoading,
    isRefetching: isProductsRefetching,
    refetch: refetchProducts,
  } = useProducts();

  const isRefreshing = isCategoriesRefetching || isProductsRefetching;

  const handleRefresh = () => {
    refetchCategories();
    refetchProducts();
  };

  // Filter and sort products in memory
  const filteredProducts = useMemo(() => filterProducts(products, filters), [products, filters]);

  const hasActiveFilter =
    filters.sort !== "featured" || filters.minPrice > 0 || filters.maxPrice > 0;

  const hasFilters =
    Boolean(filters.search.trim()) ||
    filters.categoryId !== "ALL" ||
    filters.minPrice > 0 ||
    filters.maxPrice > 0 ||
    filters.sort !== "featured";

  const updateFilters = (newValues: Partial<ExploreFilters>) => {
    setFilters((prev) => ({ ...prev, ...newValues }));
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
        className="flex-1"
        refreshControl={
          <RefreshControl
            refreshing={isRefreshing}
            onRefresh={handleRefresh}
            tintColor="#1DB954"
            colors={["#1DB954"]}
          />
        }
      >
        {/* Screen Header */}
        <ScreenHeader
          title="Explore"
          subtitle="Streetwear collections & latest drops"
          rightElement={
            <>
              <HeaderIconButton icon="heart-outline" accessibilityLabel="Wishlist" />
              <HeaderIconButton
                icon="notifications-outline"
                hasBadge={true}
                accessibilityLabel="Notifications"
              />
            </>
          }
        />

        {/* Search Input Bar */}
        <View className="px-4">
          <ExploreSearchBar
            value={filters.search}
            onChangeText={(text) => updateFilters({ search: text })}
            onClear={() => updateFilters({ search: "" })}
          />
        </View>

        {/* Horizontal Category Chips */}
        <CategoryChipList
          categories={categories}
          selectedCategoryId={filters.categoryId}
          onSelectCategory={(categoryId) => updateFilters({ categoryId })}
        />

        {/* Status Count & Filter / Sort Button */}
        <View className="mb-3 mt-3 flex-row items-center justify-between px-4">
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            {filteredProducts.length} Items Found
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

        {/* 2-Column Product Grid (From API with In-Memory Filter) */}
        <ExploreProductGrid
          products={filteredProducts}
          isLoading={isProductsLoading}
          hasFilters={hasFilters}
          onClearFilters={() => setFilters(DEFAULT_EXPLORE_FILTERS)}
        />
      </ScrollView>

      {/* Filter & Sort Bottom Sheet Modal (Buffered Draft State) */}
      <ExploreFilterModal
        visible={isFilterModalVisible}
        onClose={() => setIsFilterModalVisible(false)}
        initialSort={filters.sort}
        initialMinPrice={filters.minPrice}
        initialMaxPrice={filters.maxPrice}
        onApply={(result) => updateFilters(result)}
      />
    </SafeAreaView>
  );
}
