import React from "react";
import { View, Text } from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { OrderStatus } from "@/types/order";

export interface OrderStatusHeaderProps {
  orderNumber: string;
  status: OrderStatus;
}

interface StatusConfig {
  label: string;
  badgeBorder: string;
  renderIcon: () => React.ReactNode;
}

const STATUS_CONFIG_MAP: Record<OrderStatus, StatusConfig> = {
  PENDING: {
    label: "Pending Payment",
    badgeBorder: "border-amber-500/40",
    renderIcon: () => <Ionicons name="time-outline" size={14} color="#FBBF24" />,
  },
  CONFIRMED: {
    label: "Confirmed",
    badgeBorder: "border-primary/40",
    renderIcon: () => <Ionicons name="checkmark-circle-outline" size={14} color="#1DB954" />,
  },
  SHIPPED: {
    label: "Shipped",
    badgeBorder: "border-sky-500/40",
    renderIcon: () => (
      <MaterialCommunityIcons name="truck-delivery-outline" size={15} color="#38BDF8" />
    ),
  },
  DELIVERED: {
    label: "Delivered",
    badgeBorder: "border-emerald-500/40",
    renderIcon: () => <Ionicons name="cube-outline" size={14} color="#34D399" />,
  },
  CANCELLED: {
    label: "Cancelled",
    badgeBorder: "border-rose-500/40",
    renderIcon: () => <Ionicons name="close-circle-outline" size={14} color="#FB7185" />,
  },
};

export function OrderStatusHeader({ orderNumber, status }: OrderStatusHeaderProps) {
  const statusConfig = STATUS_CONFIG_MAP[status] ?? STATUS_CONFIG_MAP.PENDING;

  return (
    <View className="mb-5">
      {/* Top Banner Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        <View className="flex-row items-center justify-between">
          <View>
            <Text className="text-xs font-semibold text-zinc-400">Order Reference</Text>
            <Text className="mt-0.5 text-lg font-black tracking-tight text-white">
              #{orderNumber}
            </Text>
          </View>

          {/* Status Badge: No filled background, uniform white text, accented border & icon */}
          <View
            className={`flex-row items-center gap-1.5 rounded-full border bg-transparent px-3 py-1 ${statusConfig.badgeBorder}`}
          >
            {statusConfig.renderIcon()}
            <Text className="text-xs font-semibold text-white">{statusConfig.label}</Text>
          </View>
        </View>
      </View>

      {/* 15-Minute Reservation Warning for PENDING orders */}
      {status === "PENDING" && (
        <View className="mt-3 flex-row items-center gap-2.5 rounded-xl border border-amber-500/30 bg-transparent px-3.5 py-2.5">
          <Ionicons name="hourglass-outline" size={16} color="#FBBF24" />
          <Text className="flex-1 text-xs font-medium text-zinc-300">
            Stock is reserved for 15 minutes. Please complete payment to avoid order cancellation.
          </Text>
        </View>
      )}
    </View>
  );
}
