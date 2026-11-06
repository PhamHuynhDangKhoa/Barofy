import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Image } from "expo-image";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { OrderStatus, OrderSummaryResponse } from "@/types/order";
import { formatVND, formatDateTime } from "@/utils/format";

export interface OrderCardProps {
  order: OrderSummaryResponse;
}

interface StatusConfig {
  label: string;
  badgeBorder: string;
  renderIcon: () => React.ReactNode;
}

const STATUS_CONFIG_MAP: Record<OrderStatus, StatusConfig> = {
  PENDING: {
    label: "Pending",
    badgeBorder: "border-amber-500/40",
    renderIcon: () => <Ionicons name="time-outline" size={13} color="#FBBF24" />,
  },
  CONFIRMED: {
    label: "Confirmed",
    badgeBorder: "border-primary/40",
    renderIcon: () => <Ionicons name="checkmark-circle-outline" size={13} color="#1DB954" />,
  },
  SHIPPED: {
    label: "Shipped",
    badgeBorder: "border-sky-500/40",
    renderIcon: () => (
      <MaterialCommunityIcons name="truck-delivery-outline" size={13} color="#38BDF8" />
    ),
  },
  DELIVERED: {
    label: "Delivered",
    badgeBorder: "border-emerald-500/40",
    renderIcon: () => <Ionicons name="cube-outline" size={13} color="#34D399" />,
  },
  CANCELLED: {
    label: "Cancelled",
    badgeBorder: "border-rose-500/40",
    renderIcon: () => <Ionicons name="close-circle-outline" size={13} color="#FB7185" />,
  },
};

export function OrderCard({ order }: OrderCardProps) {
  const router = useRouter();
  const statusConfig = STATUS_CONFIG_MAP[order.status] ?? STATUS_CONFIG_MAP.PENDING;
  const formattedCreatedAt = formatDateTime(order.createdAt);
  const formattedUpdatedAt = formatDateTime(order.updatedAt);
  const remainingItemsCount = order.itemPreview.totalItems - 1;

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={() => router.push(`/order/${order.id}`)}
      className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm"
      accessibilityLabel={`Order ${order.orderNumber}`}
      accessibilityRole="button"
    >
      {/* Header: order number & status badge */}
      <View className="flex-row items-center justify-between pb-3">
        <Text className="text-base font-black tracking-tight text-white">#{order.orderNumber}</Text>

        <View
          className={`flex-row items-center gap-1.5 rounded-full border bg-transparent px-2.5 py-1 ${statusConfig.badgeBorder}`}
        >
          {statusConfig.renderIcon()}
          <Text className="text-xs font-semibold text-white">{statusConfig.label}</Text>
        </View>
      </View>

      {/* Middle: item preview & pricing */}
      <View className="flex-row items-center gap-3.5 border-t border-white/5 py-3">
        {/* Thumbnail */}
        <View className="h-[88px] w-[88px] overflow-hidden rounded-xl border border-white/10 bg-black/40">
          {order.itemPreview.firstItemImage ? (
            <Image
              source={{ uri: order.itemPreview.firstItemImage }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              transition={200}
            />
          ) : (
            <View className="flex-1 items-center justify-center">
              <Ionicons name="shirt-outline" size={24} color="#52525B" />
            </View>
          )}
        </View>

        {/* Product details */}
        <View className="h-[88px] flex-1 justify-between py-0.5">
          <Text numberOfLines={1} className="text-[15px] font-bold tracking-tight text-white">
            {order.itemPreview.firstItemName}
          </Text>

          <Text className="text-[13px] font-medium text-zinc-400">
            {remainingItemsCount > 0
              ? `+${remainingItemsCount} more item${remainingItemsCount > 1 ? "s" : ""}`
              : "1 item"}
          </Text>

          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-1.5">
              <Ionicons
                name={order.payment.method === "STRIPE" ? "card-outline" : "cash-outline"}
                size={13}
                color="#A1A1AA"
              />
              <Text className="text-xs font-semibold text-zinc-300">
                {order.payment.method === "STRIPE" ? "Stripe" : "Cash on Delivery"}
              </Text>
            </View>

            <View className="flex-row items-baseline gap-1">
              <Text className="text-xs text-zinc-400">Total:</Text>
              <Text className="text-[15px] font-black text-primary">
                {formatVND(order.pricing.totalAmount)}
              </Text>
            </View>
          </View>
        </View>
      </View>

      {/* Footer: timestamps & detail link */}
      <View className="flex-row items-center justify-between border-t border-white/5 pt-3">
        <View className="gap-1">
          {formattedCreatedAt && (
            <View className="flex-row items-center">
              <Text className="w-14 text-[11px] font-medium text-zinc-400">Placed:</Text>
              <Text className="text-[11px] font-semibold text-zinc-300">{formattedCreatedAt}</Text>
            </View>
          )}

          {formattedUpdatedAt && (
            <View className="flex-row items-center">
              <Text className="w-14 text-[11px] font-medium text-zinc-400">Updated:</Text>
              <Text className="text-[11px] font-semibold text-zinc-300">{formattedUpdatedAt}</Text>
            </View>
          )}
        </View>

        <View className="flex-row items-center gap-1 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5">
          <Text className="text-xs font-bold text-white">Details</Text>
          <Ionicons name="chevron-forward" size={14} color="#FFFFFF" />
        </View>
      </View>
    </TouchableOpacity>
  );
}
