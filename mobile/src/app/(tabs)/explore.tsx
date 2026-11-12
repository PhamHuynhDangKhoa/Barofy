import React from "react";
import {
  View,
  ScrollView,
  RefreshControl,
  ActivityIndicator,
  Text,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { ExploreSearchBar } from "@/components/explore/ExploreSearchBar";
import { CategoryChipList } from "@/components/explore/CategoryChipList";
import { ExploreFilterBar } from "@/components/explore/ExploreFilterBar";
import { ExploreProductGrid } from "@/components/explore/ExploreProductGrid";
import { ExploreFilterModal } from "@/components/explore/ExploreFilterModal";
import { useCategories } from "@/hooks/useCategories";
import { useInfiniteProducts } from "@/hooks/useProducts";
import { useExploreFilters } from "@/hooks/useExploreFilters";
import { ProductSortOption } from "@/types/product";

export default function ExploreScreen() {
  const router = useRouter();

  const {
    filters,
    filterParams,
    isFilterModalVisible,
    hasActiveFilter,
    hasFilters,
    updateFilters,
    resetFilters,
    openFilterModal,
    closeFilterModal,
  } = useExploreFilters();

  const {
    data: categories = [],
    isRefetching: isCategoriesRefetching,
    refetch: refetchCategories,
  } = useCategories();

  const sortOption = filters.sort === "newest" ? undefined : (filters.sort as ProductSortOption);

  const {
    products,
    totalElements,
    isLoading: isProductsLoading,
    isFetchingNextPage,
    hasNextPage,
    fetchNextPage,
    refetch: refetchProducts,
    isRefetching: isProductsRefetching,
  } = useInfiniteProducts(filterParams, sortOption);

  const isRefreshing = isCategoriesRefetching || isProductsRefetching;

  const handleRefresh = () => {
    refetchCategories();
    refetchProducts();
  };

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const { layoutMeasurement, contentOffset, contentSize } = event.nativeEvent;
    const isCloseToBottom = layoutMeasurement.height + contentOffset.y >= contentSize.height - 150;

    if (isCloseToBottom && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
        className="flex-1"
        onScroll={handleScroll}
        scrollEventThrottle={400}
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
              <HeaderIconButton
                icon="heart-outline"
                accessibilityLabel="Wishlist"
                onPress={() => router.push("/wishlist")}
              />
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
            onChangeText={(search) => updateFilters({ search })}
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
        <ExploreFilterBar
          itemCount={totalElements}
          hasActiveFilter={hasActiveFilter}
          onPressFilter={openFilterModal}
        />

        {/* 2-Column Product Grid (Server-Side Filtered & Sorted by Spring Boot) */}
        <ExploreProductGrid
          products={products}
          isLoading={isProductsLoading}
          hasFilters={hasFilters}
          onClearFilters={resetFilters}
        />

        {/* Loading Spinner for Infinite Scroll */}
        {isFetchingNextPage && (
          <View className="items-center py-6">
            <ActivityIndicator size="small" color="#1DB954" />
            <Text className="mt-2 text-xs text-zinc-500">Loading more streetwear drops...</Text>
          </View>
        )}
      </ScrollView>

      {/* Filter & Sort Bottom Sheet Modal */}
      <ExploreFilterModal
        visible={isFilterModalVisible}
        onClose={closeFilterModal}
        initialSort={filters.sort}
        initialMinPrice={filters.minPrice}
        initialMaxPrice={filters.maxPrice}
        onApply={updateFilters}
      />
    </SafeAreaView>
  );
}
