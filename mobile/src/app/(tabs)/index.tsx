import React, { useMemo } from "react";
import { ScrollView, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { BrandFooter } from "@/components/common/BrandFooter";
import { HeroBannerSlider } from "@/components/home/HeroBannerSlider";
import { HomeCategoryList } from "@/components/home/HomeCategoryList";
import { HomeTrendingProducts } from "@/components/home/HomeTrendingProducts";
import { BarofyClubCard } from "@/components/home/BarofyClubCard";
import { HomeStorePerks } from "@/components/home/HomeStorePerks";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { MOCK_HERO_BANNERS } from "@/mocks/home";
import type { ProductFilterParams } from "@/types/product";

const TRENDING_PARAMS: ProductFilterParams = { sort: "rating" };

export default function HomeScreen() {
  const router = useRouter();

  const {
    data: categories = [],
    isLoading: isCategoriesLoading,
    isRefetching: isCategoriesRefetching,
    refetch: refetchCategories,
  } = useCategories();

  const {
    data: products = [],
    isLoading: isProductsLoading,
    isRefetching: isProductsRefetching,
    refetch: refetchProducts,
  } = useProducts(TRENDING_PARAMS);

  const featuredCategories = useMemo(() => categories.slice(0, 6), [categories]);

  const trendingProducts = useMemo(() => products.slice(0, 6), [products]);

  const isRefreshing = isCategoriesRefetching || isProductsRefetching;

  const handleRefresh = () => {
    refetchCategories();
    refetchProducts();
  };

  const handleNavigateToExplore = () => {
    router.push("/(tabs)/explore");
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
        {/* Header */}
        <ScreenHeader
          isBrand={true}
          subtitle="Urban Streetwear & Culture"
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

        {/* Hero Banners */}
        <HeroBannerSlider banners={MOCK_HERO_BANNERS} />

        {/* Featured Collections */}
        <HomeCategoryList
          categories={featuredCategories}
          isLoading={isCategoriesLoading}
          onSeeAllPress={handleNavigateToExplore}
          onCategoryPress={() => handleNavigateToExplore()}
        />

        {/* Trending Drops */}
        <HomeTrendingProducts
          products={trendingProducts}
          isLoading={isProductsLoading}
          onSeeAllPress={handleNavigateToExplore}
        />

        {/* Barofy Club Perks */}
        <BarofyClubCard />

        {/* Store Commitments */}
        <HomeStorePerks />

        {/* Footer */}
        <BrandFooter />
      </ScrollView>
    </SafeAreaView>
  );
}
