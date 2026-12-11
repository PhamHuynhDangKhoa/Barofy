import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeIn } from "react-native-reanimated";
import { ProductStockStatus, RagProductCardResponse } from "@/types/ai";
import { formatVND } from "@/utils/format";

interface AiProductCarouselProps {
  products: RagProductCardResponse[];
}

const STOCK_WARNING: Partial<Record<ProductStockStatus, { label: string; colorClass: string }>> = {
  LOW_STOCK: { label: "Sắp hết hàng", colorClass: "text-amber-400" },
  OUT_OF_STOCK: { label: "Hết hàng", colorClass: "text-red-400" },
  DISCONTINUED: { label: "Ngừng bán", colorClass: "text-zinc-500" },
};

export function AiProductCarousel({ products }: AiProductCarouselProps) {
  const router = useRouter();

  if (!products.length) return null;

  return (
    <Animated.View entering={FadeIn.delay(120).duration(220)}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ gap: 12, paddingRight: 8 }}
        className="mt-3"
      >
        {products.map((product) => {
          const stockWarning = STOCK_WARNING[product.status];

          return (
            <TouchableOpacity
              key={product.id}
              activeOpacity={0.8}
              onPress={() => router.push(`/product/${product.id}`)}
              className="w-36"
            >
              {/* Clean Square Thumbnail */}
              <View className="aspect-square w-full overflow-hidden rounded-xl bg-[#1A1A1A]">
                {product.imageUrl ? (
                  <Image
                    source={{ uri: product.imageUrl }}
                    style={{ width: "100%", height: "100%" }}
                    contentFit="cover"
                    transition={200}
                  />
                ) : (
                  <View className="flex-1 items-center justify-center">
                    <Ionicons name="cube-outline" size={24} color="#52525B" />
                  </View>
                )}
              </View>

              {/* Borderless Details Below Image */}
              <View className="mt-2 px-0.5">
                <Text
                  numberOfLines={2}
                  className="text-[13px] font-medium leading-[18px] text-zinc-100"
                >
                  {product.name}
                </Text>

                <Text numberOfLines={1} className="mt-1 text-sm font-semibold text-primary">
                  {formatVND(product.price)}
                </Text>

                {stockWarning && (
                  <Text className={`mt-0.5 text-[11px] font-medium ${stockWarning.colorClass}`}>
                    {stockWarning.label}
                  </Text>
                )}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </Animated.View>
  );
}
