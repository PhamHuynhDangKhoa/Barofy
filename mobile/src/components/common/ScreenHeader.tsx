import React from "react";
import { View, Text } from "react-native";

interface ScreenHeaderProps {
  title: string;
}

export function ScreenHeader({ title }: ScreenHeaderProps) {
  return (
    <View className="items-center justify-center border-b border-white/20 px-4 py-4">
      <Text className="text-center text-2xl font-extrabold tracking-tight text-white">{title}</Text>
    </View>
  );
}
