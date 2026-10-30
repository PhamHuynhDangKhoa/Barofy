import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export function CartEmptyState() {
  const router = useRouter();

  return (
    <View className="flex-1 items-center justify-center px-6 py-16">
      {/* Icon Circle */}
      <View className="bg-card h-20 w-20 items-center justify-center rounded-full border border-white/10 shadow-sm">
        <Ionicons name="bag-handle-outline" size={36} color="#71717A" />
      </View>

      {/* Title & Description */}
      <Text className="mt-5 w-full text-center text-xl font-bold text-white">
        Your bag is empty
      </Text>
      <Text className="mt-2 text-center text-sm leading-6 text-zinc-400">
        {"Looks like you haven't added any gear yet. Check out our freshest streetwear drops."}
      </Text>

      {/* CTA Button */}
      <TouchableOpacity
        onPress={() => router.push("/(tabs)/explore")}
        activeOpacity={0.85}
        className="mt-6 flex-row items-center justify-center gap-2 rounded-full bg-primary px-8 py-3.5 shadow-md"
      >
        <Ionicons name="compass-outline" size={18} color="#000000" />
        <Text className="text-sm font-black tracking-wide text-black">Explore Drops</Text>
      </TouchableOpacity>
    </View>
  );
}
