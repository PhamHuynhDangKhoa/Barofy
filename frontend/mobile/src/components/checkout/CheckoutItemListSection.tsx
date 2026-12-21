import React from "react";
import { View, Text } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { CartItemResponse } from "@/types/cart";
import { formatVND } from "@/utils/format";

export interface CheckoutItemListSectionProps {
  items: CartItemResponse[];
}

export function CheckoutItemListSection({ items }: CheckoutItemListSectionProps) {
  return (
    <View className="mb-5">
      {/* Floating Header */}
      <View className="mb-2.5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="bag-handle-outline" size={14} color="#1DB954" />
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Sản phẩm đặt mua
          </Text>
        </View>

        <Text className="text-xs text-zinc-500">Kiểm tra lại</Text>
      </View>

      {/* Unified Content Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <View
              key={item.id}
              className={`flex-row items-center gap-3.5 p-3.5 ${
                !isLast ? "border-b border-white/5" : ""
              }`}
            >
              {/* Product Thumbnail */}
              <View className="relative h-20 w-20 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                {item.product.imageUrl ? (
                  <Image
                    source={{ uri: item.product.imageUrl }}
                    style={{ width: "100%", height: "100%" }}
                    contentFit="cover"
                    transition={200}
                  />
                ) : (
                  <View className="flex-1 items-center justify-center">
                    <Ionicons name="shirt-outline" size={22} color="#52525B" />
                  </View>
                )}
              </View>

              {/* Product Info */}
              <View className="h-20 flex-1 justify-between py-0.5">
                {/* Title */}
                <Text numberOfLines={1} className="text-sm font-bold text-white">
                  {item.product.name}
                </Text>

                {/* Bottom Row: [Quantity + Unit Price] on Left, [Total Price] on Right */}
                <View className="flex-row items-end justify-between">
                  {/* Left Column: Quantity on top, Unit Price directly below */}
                  <View>
                    <Text className="text-xs text-zinc-400">
                      Số lượng: <Text className="font-bold text-white">{item.quantity}</Text>
                    </Text>
                    <Text className="mt-0.5 text-xs font-semibold text-zinc-400">
                      {formatVND(item.product.price)}
                    </Text>
                  </View>

                  {/* Right: Total Price directly without 'Total' label */}
                  <Text className="text-base font-black text-primary">
                    {formatVND(item.subtotal)}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
