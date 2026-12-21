import { Stack } from "expo-router";
import { THEME } from "@/constants/theme";

export default function AuthLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: THEME.colors.background },
        animation: "ios_from_right",
        animationDuration: 500,
      }}
    />
  );
}
