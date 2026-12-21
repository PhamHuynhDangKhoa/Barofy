import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { User } from "@/types/auth";

interface ProfileCardProps {
  user: User | null;
  onEditProfilePress?: () => void;
}

export function ProfileCard({ user, onEditProfilePress }: ProfileCardProps) {
  const router = useRouter();

  return (
    <View className="mb-6 rounded-2xl border border-white/20 bg-surface p-5 shadow-sm">
      {/* Top Info Row */}
      <View className="flex-row items-center gap-4">
        {/* Avatar: User Photo or Guest Icon */}
        <View className="bg-card h-14 w-14 items-center justify-center overflow-hidden rounded-full border-2 border-primary shadow-sm">
          {user ? (
            <Image
              source={{ uri: user.imageUrl || "" }}
              style={{ width: "100%", height: "100%" }}
              contentFit="cover"
              transition={200}
            />
          ) : (
            <Ionicons name="person" size={24} color="#1DB954" />
          )}
        </View>

        {/* User Info / Guest CTA */}
        <View className="flex-1">
          <Text className="text-xl font-bold tracking-tight text-white" numberOfLines={1}>
            {user ? user.name : "Chào mừng đến Barofy"}
          </Text>
          <Text className="mt-0.5 text-sm text-zinc-300" numberOfLines={1}>
            {user ? user.email : "Đăng nhập để theo dõi đơn hàng & lưu yêu thích"}
          </Text>
        </View>
      </View>

      {/* Action Button: Edit Profile (logged in) or Sign In / Register (guest) */}
      {user ? (
        <TouchableOpacity
          onPress={onEditProfilePress}
          activeOpacity={0.8}
          className="bg-card mt-4 flex-row items-center justify-center gap-2 rounded-full border border-white/20 py-3.5 shadow-sm"
        >
          <Ionicons name="create-outline" size={17} color="#FFFFFF" />
          <Text className="text-sm font-bold tracking-wide text-white">Chỉnh sửa hồ sơ</Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          onPress={() => router.push("/(auth)/login")}
          activeOpacity={0.85}
          className="mt-4 items-center justify-center rounded-full bg-primary py-3.5 shadow-md"
        >
          <Text numberOfLines={1} className="text-base font-bold tracking-wide text-black">
            Đăng nhập / Đăng ký
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
