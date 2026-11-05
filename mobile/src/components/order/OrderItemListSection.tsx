import React from "react";
import { View, Text } from "react-native";
import { Image } from "expo-image";
import { Ionicons } from "@expo/vector-icons";
import { OrderItemResponse } from "@/types/order";
import { formatVND } from "@/utils/format";

export interface OrderItemListSectionProps {
  items: OrderItemResponse[];
}

export function OrderItemListSection({ items }: OrderItemListSectionProps) {
  return (
    <View className="mb-5">
      <View className="mb-2.5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="bag-handle-outline" size={14} color="#1DB954" />
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Purchased Items
          </Text>
        </View>
      </View>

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
              <View className="h-20 w-20 overflow-hidden rounded-xl border border-white/10 bg-black/40">
                {item.productImage ? (
                  <Image
                    source={{ uri: item.productImage }}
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

              <View className="h-20 flex-1 justify-between py-0.5">
                <Text numberOfLines={1} className="text-sm font-bold text-white">
                  {item.productName}
                </Text>

                <View className="flex-row items-end justify-between">
                  <View>
                    <Text className="text-xs text-zinc-400">
                      Quantity: <Text className="font-bold text-white">{item.quantity}</Text>
                    </Text>
                    <Text className="mt-0.5 text-xs font-semibold text-zinc-400">
                      {formatVND(item.price)}
                    </Text>
                  </View>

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
