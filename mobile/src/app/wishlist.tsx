import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AuthGuard } from "@/components/common/AuthGuard";
import { BrandFooter } from "@/components/common/BrandFooter";
import { WishlistItemCard } from "@/components/wishlist/WishlistItemCard";
import { WishlistEmptyState } from "@/components/wishlist/WishlistEmptyState";
import { ProductCard } from "@/components/product/ProductCard";
import { useWishlist } from "@/hooks/useWishlist";
import { useProducts } from "@/hooks/useProducts";

export default function WishlistScreen() {
  const router = useRouter();

  const { items, isLoading, isRefetching, refetch } = useWishlist();

  const { data: ratedProducts = [] } = useProducts({ sort: "rating" });
  const recommendedProducts = ratedProducts.slice(0, 4);

  const handleRefresh = () => {
    refetch();
  };

  return (
    <AuthGuard>
      <SafeAreaView edges={["top"]} className="flex-1 bg-background">
        {/* Navigation Header */}
        <View className="flex-row items-center justify-between border-b border-white/5 px-4 pb-3 pt-2">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity
              onPress={() => router.back()}
              activeOpacity={0.7}
              className="h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface shadow-sm"
              accessibilityLabel="Go back"
            >
              <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
            </TouchableOpacity>

            <Text className="text-xl font-black tracking-tight text-white">Wishlist</Text>
          </View>
        </View>

        {/* Content Body */}
        {isLoading && !isRefetching ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1DB954" />
          </View>
        ) : (
          <ScrollView
            className="flex-1"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{
              flexGrow: 1,
              paddingTop: items.length > 0 ? 16 : 0,
              paddingBottom: 48,
            }}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={handleRefresh}
                tintColor="#1DB954"
                colors={["#1DB954"]}
              />
            }
          >
            {items.length === 0 ? (
              <WishlistEmptyState />
            ) : (
              <>
                {/* Saved Items Section Header */}
                <View className="mb-3.5 flex-row items-center gap-2 px-4">
                  <Ionicons name="heart" size={14} color="#1DB954" />
                  <Text className="text-xs font-bold uppercase tracking-wider text-white">
                    Your Saved Items
                  </Text>
                </View>

                {/* 2-Column Lookbook Grid */}
                <View className="flex-row flex-wrap px-2.5">
                  {items.map((item) => (
                    <View key={item.id} className="w-1/2 px-1.5">
                      <WishlistItemCard item={item} />
                    </View>
                  ))}
                </View>

                {/* You Might Also Like Section (Sorted by rating, top 4) */}
                {recommendedProducts.length > 0 && (
                  <View className="mt-8 px-4">
                    <View className="mb-3.5 flex-row items-center justify-between">
                      <View className="flex-row items-center gap-2">
                        <Ionicons name="sparkles" size={14} color="#1DB954" />
                        <Text className="text-xs font-bold uppercase tracking-wider text-white">
                          You Might Also Like
                        </Text>
                      </View>
                      <TouchableOpacity
                        onPress={() => router.push("/(tabs)/explore")}
                        activeOpacity={0.7}
                        className="flex-row items-center gap-1 rounded-full border border-white/15 bg-surface px-3 py-1"
                      >
                        <Text className="text-xs font-bold text-white">View All</Text>
                        <Ionicons name="arrow-forward" size={12} color="#1DB954" />
                      </TouchableOpacity>
                    </View>

                    {/* 2-Column Grid for recommendations */}
                    <View className="-mx-1.5 flex-row flex-wrap">
                      {recommendedProducts.map((product) => (
                        <View key={product.id} className="w-1/2 px-1.5">
                          <ProductCard product={product} />
                        </View>
                      ))}
                    </View>
                  </View>
                )}

                {/* Minimalist Brand Footer */}
                <View className="mt-6">
                  <BrandFooter />
                </View>
              </>
            )}
          </ScrollView>
        )}
      </SafeAreaView>
    </AuthGuard>
  );
}
