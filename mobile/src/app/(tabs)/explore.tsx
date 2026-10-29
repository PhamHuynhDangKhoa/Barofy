import React, { useState, useMemo } from "react";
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
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { ExploreSearchBar } from "@/components/explore/ExploreSearchBar";
import { CategoryChipList } from "@/components/explore/CategoryChipList";
import { ProductCard } from "@/components/product/ProductCard";
import { ExploreFilterModal } from "@/components/explore/ExploreFilterModal";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { ExploreFilters, DEFAULT_EXPLORE_FILTERS, filterProducts } from "@/utils/filter";

export default function ExploreScreen() {
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);

  // Fetch data from backend
  // Lấy refetch cho cả categories lẫn products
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

  const updateFilters = (newValues: Partial<ExploreFilters>) => {
    setFilters((prev) => ({ ...prev, ...newValues }));
  };

  const renderProductContent = () => {
    if (isProductsLoading) {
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

    if (filteredProducts.length === 0) {
      return (
        <View className="items-center justify-center px-4 py-16">
          <Ionicons name="filter-outline" size={44} color="#71717A" />
          <Text className="mt-3 text-sm font-bold text-zinc-300">No matching products</Text>
          <Text className="mt-1 text-center text-xs text-zinc-500">
            Try adjusting your search query, category, or price range.
          </Text>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => setFilters(DEFAULT_EXPLORE_FILTERS)}
            className="mt-4 rounded-full border border-primary/40 bg-primary/10 px-4 py-2"
          >
            <Text className="text-xs font-bold text-primary">Clear All Filters</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View className="flex-row flex-wrap px-2.5">
        {filteredProducts.map((product) => (
          <View key={product.id} className="w-1/2 px-1.5">
            <ProductCard product={product} />
          </View>
        ))}
      </View>
    );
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
        {renderProductContent()}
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
