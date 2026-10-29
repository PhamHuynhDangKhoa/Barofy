import React from "react";
import { View, Text } from "react-native";

interface ScreenHeaderProps {
  title: string;
  subtitle?: string;
}

export function ScreenHeader({ title, subtitle }: ScreenHeaderProps) {
  return (
    <View className="px-4 pb-3 pt-2">
      <Text className="text-2xl font-black tracking-tight text-white">{title}</Text>
      {subtitle ? (
        <Text className="mt-0.5 text-xs font-medium text-zinc-400">{subtitle}</Text>
      ) : null}
    </View>
  );
}
