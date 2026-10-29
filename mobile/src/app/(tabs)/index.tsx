import React, { useMemo } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { BrandFooter } from "@/components/common/BrandFooter";
import { HeroBannerSlider } from "@/components/home/HeroBannerSlider";
import { HomeCategoryList } from "@/components/home/HomeCategoryList";
import { BarofyClubCard } from "@/components/home/BarofyClubCard";
import { HomeStorePerks } from "@/components/home/HomeStorePerks";
import { ProductCard } from "@/components/product/ProductCard";
import { useCategories } from "@/hooks/useCategories";
import { useProducts } from "@/hooks/useProducts";
import { filterProducts, DEFAULT_EXPLORE_FILTERS } from "@/utils/filter";
import { MOCK_HERO_BANNERS } from "@/mocks/home";

export default function HomeScreen() {
  const router = useRouter();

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

  const featuredCategories = useMemo(() => categories.slice(0, 6), [categories]);

  const trendingProducts = useMemo(() => {
    return filterProducts(products, {
      ...DEFAULT_EXPLORE_FILTERS,
      sort: "rating",
    }).slice(0, 6);
  }, [products]);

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
              <HeaderIconButton icon="heart-outline" accessibilityLabel="Wishlist" />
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
          onSeeAllPress={handleNavigateToExplore}
          onCategoryPress={() => handleNavigateToExplore()}
        />

        {/* Trending Drops Header */}
        <View className="mb-3 mt-6 flex-row items-center justify-between px-4">
          <View>
            <View className="flex-row items-center gap-1.5">
              <Ionicons name="flame" size={18} color="#1DB954" />
              <Text className="text-lg font-black tracking-tight text-white">Trending Drops</Text>
            </View>
            <Text className="mt-0.5 text-xs font-medium text-zinc-400">
              Fresh streetwear arrivals this week
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleNavigateToExplore}
            className="flex-row items-center gap-1 rounded-full border border-white/15 bg-surface px-3 py-1"
          >
            <Text className="text-xs font-bold text-white">See All</Text>
            <Ionicons name="arrow-forward" size={12} color="#1DB954" />
          </TouchableOpacity>
        </View>

        {/* Products Grid */}
        {isProductsLoading ? (
          <View className="items-center justify-center py-12">
            <ActivityIndicator size="small" color="#1DB954" />
            <Text className="mt-2.5 text-xs font-semibold text-zinc-500">
              Loading latest drops...
            </Text>
          </View>
        ) : trendingProducts.length === 0 ? (
          <View className="items-center justify-center py-8">
            <Text className="text-xs font-semibold text-zinc-500">No drops available</Text>
          </View>
        ) : (
          <View className="flex-row flex-wrap px-2.5">
            {trendingProducts.map((product) => (
              <View key={product.id} className="w-1/2 px-1.5">
                <ProductCard product={product} />
              </View>
            ))}
          </View>
        )}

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
