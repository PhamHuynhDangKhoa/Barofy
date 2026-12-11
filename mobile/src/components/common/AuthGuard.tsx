import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore } from "@/store/useAuthStore";

interface AuthGuardProps {
  children: React.ReactNode;
  icon?: keyof typeof Ionicons.glyphMap;
  title?: string;
  subtitle?: string;
  actionLabel?: string;
}

export function AuthGuard({
  children,
  icon = "lock-closed-outline",
  title = "Yêu cầu đăng nhập",
  subtitle = "Vui lòng đăng nhập để xem sản phẩm đã lưu, đơn hàng và trải nghiệm cá nhân hóa.",
  actionLabel = "Đăng nhập / Đăng ký",
}: AuthGuardProps) {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return (
      <View className="flex-1 items-center justify-center px-6 py-16">
        {/* Glowing Icon Circle */}
        <View className="h-20 w-20 items-center justify-center rounded-full border border-primary/20 bg-primary/10 shadow-sm">
          <Ionicons name={icon} size={36} color="#1DB954" />
        </View>

        {/* Title & Description */}
        <Text className="mt-5 text-center text-xl font-bold tracking-tight text-white">
          {title}
        </Text>
        <Text className="mt-2 max-w-xs text-center text-sm leading-6 text-zinc-400">
          {subtitle}
        </Text>

        {/* Primary Auth Action Button */}
        <TouchableOpacity
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.85}
          className="mt-6 w-full max-w-xs flex-row items-center justify-center gap-2 rounded-full bg-primary py-3.5 shadow-md active:bg-primary/90"
        >
          <Ionicons name="log-in-outline" size={18} color="#000000" />
          <Text numberOfLines={1} className="text-sm font-black tracking-wide text-black">
            {actionLabel}
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  return <>{children}</>;
}
