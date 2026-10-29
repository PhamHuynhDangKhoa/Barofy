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
    title: "Fast Dispatch",
    desc: "Ships within 24 hours",
  },
  {
    icon: "shield-checkmark-outline",
    title: "100% Authentic",
    desc: "Certified genuine gear",
  },
  {
    icon: "refresh-outline",
    title: "7-Day Return",
    desc: "Hassle-free exchange",
  },
  {
    icon: "headset-outline",
    title: "24/7 Support",
    desc: "Dedicated squad care",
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
