import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export interface HeaderIconButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  size?: number;
  color?: string;
  hasBadge?: boolean;
  badgeColor?: string;
  onPress?: () => void;
  accessibilityLabel?: string;
}

export function HeaderIconButton({
  icon,
  size = 19,
  color = "#FFFFFF",
  hasBadge = false,
  badgeColor = "#1DB954",
  onPress,
  accessibilityLabel,
}: HeaderIconButtonProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={onPress}
      accessibilityLabel={accessibilityLabel}
      className="relative h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-surface"
    >
      <Ionicons name={icon} size={size} color={color} />
      {hasBadge ? (
        <View
          style={{ backgroundColor: badgeColor }}
          className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full"
        />
      ) : null}
    </TouchableOpacity>
  );
}
