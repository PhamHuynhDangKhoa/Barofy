import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { HeroBannerItem } from "@/mocks/home";

interface HeroBannerSliderProps {
  banners: HeroBannerItem[];
}

export function HeroBannerSlider({ banners }: HeroBannerSliderProps) {
  const { width: screenWidth } = useWindowDimensions();
  const bannerWidth = screenWidth - 32;
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = event.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / bannerWidth);
    if (index !== activeIndex && index >= 0 && index < banners.length) {
      setActiveIndex(index);
    }
  };

  return (
    <View className="mt-2 px-4">
      {/* Banner Horizontal Carousel */}
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        snapToInterval={bannerWidth + 12}
        decelerationRate="fast"
        contentContainerStyle={{ gap: 12 }}
      >
        {banners.map((banner) => (
          <TouchableOpacity
            key={banner.id}
            activeOpacity={0.9}
            style={{ width: bannerWidth }}
            className="bg-card relative h-52 overflow-hidden rounded-3xl border border-white/15 shadow-lg"
          >
            {/* Background Image */}
            <Image
              source={{ uri: banner.imageUrl }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              transition={200}
            />

            {/* Dark Vignette Overlay for Crisp Readability */}
            <View className="absolute inset-0 bg-black/50" />

            {/* Banner Text Content */}
            <View className="absolute inset-0 justify-between p-5">
              {/* Top Tag & Badge */}
              <View className="flex-row items-center justify-between">
                <View className="rounded-full bg-primary px-3 py-1">
                  <Text className="text-[10px] font-black uppercase tracking-wider text-black">
                    {banner.tag}
                  </Text>
                </View>

                <View className="rounded-full border border-primary/50 bg-black/60 px-3 py-1">
                  <Text className="text-[10px] font-black uppercase tracking-wider text-primary">
                    {banner.badge}
                  </Text>
                </View>
              </View>

              {/* Bottom Title & Subtitle + CTA */}
              <View>
                <Text className="text-2xl font-black uppercase tracking-tight text-white shadow-sm">
                  {banner.title}
                </Text>
                <Text className="mt-0.5 text-xs font-semibold text-zinc-300">
                  {banner.subtitle}
                </Text>

                <View className="mt-2.5 flex-row items-center gap-1.5 self-start rounded-full border border-white/20 bg-white/20 px-3 py-1">
                  <Text className="text-[11px] font-bold text-white">Khám phá ngay</Text>
                  <Ionicons name="arrow-forward" size={11} color="#FFFFFF" />
                </View>
              </View>
            </View>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Pagination Dot Indicators */}
      <View className="mt-3 flex-row items-center justify-center gap-1.5">
        {banners.map((banner, index) => {
          const isActive = index === activeIndex;
          return (
            <View
              key={banner.id}
              style={{
                width: isActive ? 22 : 6,
                height: 6,
                borderRadius: 9999,
                backgroundColor: isActive ? "#1DB954" : "rgba(255, 255, 255, 0.25)",
              }}
            />
          );
        })}
      </View>
    </View>
  );
}
