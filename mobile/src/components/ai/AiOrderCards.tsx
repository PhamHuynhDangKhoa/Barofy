import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeIn } from "react-native-reanimated";
import { RagOrderCardResponse } from "@/types/ai";
import { OrderStatus } from "@/types/order";
import { formatVND } from "@/utils/format";

interface AiOrderCardsProps {
  orders: RagOrderCardResponse[];
}

const ORDER_STATUS_INFO: Record<OrderStatus, { label: string; dotColor: string }> = {
  PENDING: { label: "Chờ xác nhận", dotColor: "#FBBF24" },
  CONFIRMED: { label: "Đã xác nhận", dotColor: "#1DB954" },
  SHIPPED: { label: "Đang giao", dotColor: "#38BDF8" },
  DELIVERED: { label: "Đã giao", dotColor: "#34D399" },
  CANCELLED: { label: "Đã hủy", dotColor: "#FB7185" },
};

export function AiOrderCards({ orders }: AiOrderCardsProps) {
  const router = useRouter();

  if (!orders.length) return null;

  return (
    <Animated.View entering={FadeIn.delay(120).duration(220)} className="mt-3 gap-2">
      {orders.map((order) => {
        const statusInfo = ORDER_STATUS_INFO[order.status] ?? ORDER_STATUS_INFO.PENDING;

        return (
          <TouchableOpacity
            key={order.id}
            activeOpacity={0.8}
            onPress={() => router.push(`/order/${order.id}`)}
            className="flex-row items-center gap-3 rounded-2xl bg-[#1A1A1A] p-3"
          >
            {/* Thumbnail 44x44 */}
            <View className="h-11 w-11 overflow-hidden rounded-xl bg-[#242424]">
              {order.firstItemImage ? (
                <Image
                  source={{ uri: order.firstItemImage }}
                  style={{ width: "100%", height: "100%" }}
                  contentFit="cover"
                  transition={200}
                />
              ) : (
                <View className="flex-1 items-center justify-center">
                  <Ionicons name="receipt-outline" size={18} color="#71717A" />
                </View>
              )}
            </View>

            {/* Info 2 Rows */}
            <View className="flex-1">
              <View className="flex-row items-center justify-between gap-2">
                <Text numberOfLines={1} className="flex-1 text-[13px] font-semibold text-zinc-100">
                  #{order.orderNumber}
                </Text>
                <View className="flex-row items-center gap-1.5">
                  <View
                    style={{ backgroundColor: statusInfo.dotColor }}
                    className="h-1.5 w-1.5 rounded-full"
                  />
                  <Text className="text-xs font-medium text-zinc-300">{statusInfo.label}</Text>
                  <Ionicons name="chevron-forward" size={13} color="#71717A" />
                </View>
              </View>

              <View className="mt-1 flex-row items-center justify-between gap-2">
                <Text numberOfLines={1} className="flex-1 text-xs text-zinc-400">
                  {order.firstItemName} · {order.totalItems} SP
                </Text>
                <Text className="text-[13px] font-semibold text-primary">
                  {formatVND(order.totalAmount)}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        );
      })}
    </Animated.View>
  );
}
