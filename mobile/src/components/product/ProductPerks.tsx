import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function ProductPerks() {
  return (
    <View className="flex-row justify-between rounded-2xl border border-white/15 bg-surface p-4">
      <View className="flex-1 items-center border-r border-white/10 px-1">
        <Ionicons name="shield-checkmark-outline" size={20} color="#1DB954" />
        <Text className="mt-1 text-[11px] font-bold text-white">100% Authentic</Text>
        <Text className="text-[10px] text-zinc-400">Verified Drop</Text>
      </View>
      <View className="flex-1 items-center border-r border-white/10 px-1">
        <Ionicons name="flash-outline" size={20} color="#1DB954" />
        <Text className="mt-1 text-[11px] font-bold text-white">Fast Dispatch</Text>
        <Text className="text-[10px] text-zinc-400">Within 24 Hours</Text>
      </View>
      <View className="flex-1 items-center px-1">
        <Ionicons name="refresh-outline" size={20} color="#1DB954" />
        <Text className="mt-1 text-[11px] font-bold text-white">7-Day Return</Text>
        <Text className="text-[10px] text-zinc-400">Hassle-Free</Text>
      </View>
    </View>
  );
}
