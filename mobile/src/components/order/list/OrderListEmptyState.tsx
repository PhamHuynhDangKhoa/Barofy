import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { OrderFilterStatus } from "./types";

export interface OrderListEmptyStateProps {
  filterStatus: OrderFilterStatus;
  onResetFilter: () => void;
}

export function OrderListEmptyState({ filterStatus, onResetFilter }: OrderListEmptyStateProps) {
  const router = useRouter();
  const isFiltered = filterStatus !== "ALL";

  return (
    <View className="flex-1 items-center justify-center px-6 py-16">
      <View className="h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-surface shadow-sm">
        <Ionicons name="receipt-outline" size={36} color="#71717A" />
      </View>

      <Text className="mt-5 w-full text-center text-xl font-bold text-white">
        {isFiltered ? `No ${filterStatus.toLowerCase()} orders` : "No orders yet"}
      </Text>

      <Text className="mt-2 text-center text-sm leading-6 text-zinc-400">
        {isFiltered
          ? "You don't have any orders matching this status filter. Check other tabs or reset the filter."
          : "Looks like you haven't placed any streetwear drops yet. Explore our freshest releases."}
      </Text>

      {isFiltered ? (
        <TouchableOpacity
          onPress={onResetFilter}
          activeOpacity={0.85}
          className="mt-6 flex-row items-center justify-center gap-2 rounded-full border border-white/20 bg-surface px-7 py-3 shadow-md"
        >
          <Ionicons name="refresh-outline" size={17} color="#FFFFFF" />
          <Text className="text-sm font-bold text-white">View All Orders</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => router.push("/(tabs)/explore")}
          activeOpacity={0.85}
          className="mt-6 flex-row items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 shadow-md"
        >
          <Ionicons name="compass-outline" size={18} color="#000000" />
          <Text className="text-sm font-black tracking-wide text-black">Explore Drops</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
