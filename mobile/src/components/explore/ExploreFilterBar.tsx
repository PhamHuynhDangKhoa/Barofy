import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ExploreFilterBarProps {
  itemCount: number;
  hasActiveFilter: boolean;
  onPressFilter: () => void;
}

export function ExploreFilterBar({
  itemCount,
  hasActiveFilter,
  onPressFilter,
}: ExploreFilterBarProps) {
  return (
    <View className="mb-3 mt-3 flex-row items-center justify-between px-4">
      <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
        {itemCount} Items Found
      </Text>

      <TouchableOpacity
        activeOpacity={0.7}
        onPress={onPressFilter}
        className="flex-row items-center gap-1.5 rounded-full border border-white/20 bg-surface px-3.5 py-1.5 shadow-sm"
      >
        <Ionicons name="options-outline" size={13} color="#1DB954" />
        <Text className="text-xs font-bold text-white">Filter & Sort</Text>
        {hasActiveFilter ? (
          <View className="h-1.5 w-1.5 rounded-full bg-primary" />
        ) : (
          <Ionicons name="chevron-down" size={12} color="#A1A1AA" />
        )}
      </TouchableOpacity>
    </View>
  );
}
