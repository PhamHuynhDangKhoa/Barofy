import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function ProductPerks() {
  return (
    <View className="flex-row justify-between rounded-2xl border border-white/15 bg-surface p-4">
      <View className="flex-1 items-center border-r border-white/10 px-1">
        <Ionicons name="shield-checkmark-outline" size={20} color="#1DB954" />
        <Text className="mt-1 text-[11px] font-bold text-white">100% Chính hãng</Text>
        <Text className="text-[10px] text-zinc-400">Bảo hành đầy đủ</Text>
      </View>
      <View className="flex-1 items-center border-r border-white/10 px-1">
        <Ionicons name="flash-outline" size={20} color="#1DB954" />
        <Text className="mt-1 text-[11px] font-bold text-white">Giao nhanh</Text>
        <Text className="text-[10px] text-zinc-400">Trong 24 giờ</Text>
      </View>
      <View className="flex-1 items-center px-1">
        <Ionicons name="refresh-outline" size={20} color="#1DB954" />
        <Text className="mt-1 text-[11px] font-bold text-white">Đổi trả 7 ngày</Text>
        <Text className="text-[10px] text-zinc-400">Miễn phí đổi mới</Text>
      </View>
    </View>
  );
}
