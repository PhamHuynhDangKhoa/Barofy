import React, { useState } from "react";
import {
  View,
  ScrollView,
  NativeSyntheticEvent,
  NativeScrollEvent,
  useWindowDimensions,
} from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";

interface ProductImageGalleryProps {
  imageUrls: string[];
}

export function ProductImageGallery({ imageUrls }: ProductImageGalleryProps) {
  const { width } = useWindowDimensions();
  const galleryHeight = Math.round(width * 0.8);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const scrollOffset = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollOffset / width);
    if (index !== activeIndex && index >= 0 && index < imageUrls.length) {
      setActiveIndex(index);
    }
  };

  if (!imageUrls || imageUrls.length === 0) {
    return (
      <View
        style={{ width, height: galleryHeight }}
        className="bg-card items-center justify-center border-b border-white/10"
      >
        <Ionicons name="shirt-outline" size={56} color="#52525B" />
      </View>
    );
  }

  return (
    <View
      style={{ width, height: galleryHeight }}
      className="bg-card relative border-b border-white/10"
    >
      <ScrollView
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
      >
        {imageUrls.map((url, index) => (
          <View
            key={`${url}-${index}`}
            style={{ width, height: galleryHeight }}
            className="items-center justify-center p-4 pt-10"
          >
            <Image
              source={{ uri: url }}
              style={{ width: "100%", height: "100%" }}
              contentFit="contain"
              transition={200}
            />
          </View>
        ))}
      </ScrollView>

      {/* Pagination Indicators (Only when multiple images exist) */}
      {imageUrls.length > 1 && (
        <View className="absolute bottom-3 left-0 right-0 flex-row items-center justify-center gap-1.5">
          {imageUrls.map((_, index) => (
            <View
              key={index}
              className={`h-1.5 rounded-full transition-all ${
                index === activeIndex ? "w-5 bg-primary" : "w-1.5 bg-white/40"
              }`}
            />
          ))}
        </View>
      )}
    </View>
  );
}
