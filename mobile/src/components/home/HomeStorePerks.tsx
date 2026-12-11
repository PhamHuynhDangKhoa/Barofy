import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface PerkItem {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  desc: string;
}

const STORE_PERKS: PerkItem[] = [
  {
    icon: "flash-outline",
    title: "Giao hàng nhanh",
    desc: "Xử lý đơn trong 24 giờ",
  },
  {
    icon: "shield-checkmark-outline",
    title: "100% Chính hãng",
    desc: "Bảo hành chính thức đầy đủ",
  },
  {
    icon: "refresh-outline",
    title: "Đổi trả 7 ngày",
    desc: "Hỗ trợ đổi trả dễ dàng",
  },
  {
    icon: "headset-outline",
    title: "Hỗ trợ 24/7",
    desc: "Tư vấn tận tâm mọi lúc",
  },
];

export function HomeStorePerks() {
  return (
    <View className="mt-8 px-4">
      {/* 2x2 Grid of Store Commitments */}
      <View className="flex-row flex-wrap justify-between gap-y-2.5">
        {STORE_PERKS.map((perk, index) => (
          <View
            key={index}
            className="w-[48.5%] rounded-2xl border border-white/10 bg-surface p-3.5 shadow-sm"
          >
            <View className="h-8 w-8 items-center justify-center rounded-xl bg-primary/10">
              <Ionicons name={perk.icon} size={18} color="#1DB954" />
            </View>
            <Text className="mt-2.5 text-xs font-bold text-white">{perk.title}</Text>
            <Text className="mt-0.5 text-[10px] font-medium text-zinc-400">{perk.desc}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
