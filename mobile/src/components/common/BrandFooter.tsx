import React from "react";
import { View, Text } from "react-native";

export function BrandFooter() {
  return (
    <View className="mt-10 items-center px-6">
      {/* Brand Logo Watermark */}
      <View className="flex-row items-center">
        <Text className="text-base font-black tracking-widest text-zinc-500">BAROFY</Text>
        <View className="ml-1 h-1.5 w-1.5 rounded-full bg-primary" />
      </View>

      {/* Slogan & Copyright */}
      <Text className="mt-1 text-center text-[11px] font-semibold uppercase tracking-wider text-zinc-600">
        Crafted for the Streets • Urban Culture & Apparel
      </Text>
      <Text className="mt-1 text-[10px] text-zinc-700">
        © 2026 BAROFY INC. ALL RIGHTS RESERVED.
      </Text>
    </View>
  );
}
