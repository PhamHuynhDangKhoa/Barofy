import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { BrandFooter } from "@/components/common/BrandFooter";
import { HeroBannerSlider } from "@/components/home/HeroBannerSlider";
import { HomeCategoryList } from "@/components/home/HomeCategoryList";
import { BarofyClubCard } from "@/components/home/BarofyClubCard";
import { HomeStorePerks } from "@/components/home/HomeStorePerks";
import { ProductCard } from "@/components/product/ProductCard";
import { MOCK_HERO_BANNERS } from "@/mocks/home";
import { MOCK_EXPLORE_CATEGORIES, MOCK_EXPLORE_PRODUCTS } from "@/mocks/explore";

export default function HomeScreen() {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 48 }}
        className="flex-1"
      >
        {/* Section 1: Universal Screen Header */}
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

        {/* Section 2: Hero Banner Carousel  */}
        <HeroBannerSlider banners={MOCK_HERO_BANNERS} />

        {/* Section 3: Featured Collections */}
        <HomeCategoryList categories={MOCK_EXPLORE_CATEGORIES} />

        {/* Section 4: Trending Drops Title */}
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
            className="flex-row items-center gap-1 rounded-full border border-white/15 bg-surface px-3 py-1"
          >
            <Text className="text-xs font-bold text-white">See All</Text>
            <Ionicons name="arrow-forward" size={12} color="#1DB954" />
          </TouchableOpacity>
        </View>

        {/* Section 5: 2-Column Product Grid */}
        <View className="flex-row flex-wrap px-2.5">
          {MOCK_EXPLORE_PRODUCTS.map((product) => (
            <View key={product.id} className="w-1/2 px-1.5">
              <ProductCard product={product} />
            </View>
          ))}
        </View>

        {/* Section 6: Barofy Club Card */}
        <BarofyClubCard />

        {/* Section 7: Store Commitments & Service Perks */}
        <HomeStorePerks />

        {/* Section 8: Minimalist Streetwear Footer */}
        <BrandFooter />
      </ScrollView>
    </SafeAreaView>
  );
}
