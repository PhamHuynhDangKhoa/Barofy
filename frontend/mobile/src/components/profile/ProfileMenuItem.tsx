import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface ProfileMenuItemProps {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  value?: string;
  isLast?: boolean;
  onPress?: () => void;
}

export function ProfileMenuItem({
  icon,
  title,
  value,
  isLast = false,
  onPress,
}: ProfileMenuItemProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      className={`flex-row items-center justify-between px-4 py-4 ${
        !isLast ? "border-b border-white/20" : ""
      }`}
    >
      <View className="flex-row items-center gap-3.5">
        {/* Neon accented icon container */}
        <View className="h-9 w-9 items-center justify-center rounded-xl border border-primary/25 bg-primary/10">
          <Ionicons name={icon} size={19} color="#1DB954" />
        </View>
        <Text className="text-base font-semibold tracking-tight text-white">{title}</Text>
      </View>

      <View className="flex-row items-center gap-2">
        {value ? <Text className="text-sm font-medium text-white">{value}</Text> : null}
        <Ionicons name="chevron-forward" size={18} color="#A1A1AA" />
      </View>
    </TouchableOpacity>
  );
}
