import React from "react";
import { Ionicons } from "@expo/vector-icons";
import { THEME } from "@/constants/theme";

type TabBarIconProps = {
  name: "home" | "compass" | "bag-handle" | "person";
  focused: boolean;
};

export function TabBarIcon({ name, focused }: TabBarIconProps) {
  const iconName = focused ? name : (`${name}-outline` as const);
  const color = focused ? THEME.colors.primary : THEME.colors.textSecondary;

  return <Ionicons name={iconName} size={22} color={color} />;
}
