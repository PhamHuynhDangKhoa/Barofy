import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { User } from "@/types/auth";

interface ProfileCardProps {
  user: User | null;
}

export function ProfileCard({ user }: ProfileCardProps) {
  const router = useRouter();

  if (user) {
    const initialLetter = user.name ? user.name.charAt(0).toUpperCase() : "U";

    return (
      <View className="mb-6 rounded-2xl border border-white/20 bg-surface p-5 shadow-sm">
        <View className="flex-row items-center gap-4">
          {/* Avatar with initial letter & Barofy Neon border */}
          <View className="bg-card h-16 w-16 items-center justify-center rounded-full border-2 border-primary shadow-sm">
            <Text className="text-2xl font-extrabold text-white">{initialLetter}</Text>
          </View>

          {/* User Details */}
          <View className="flex-1">
            <Text className="text-2xl font-bold tracking-tight text-white" numberOfLines={1}>
              {user.name}
            </Text>
            <Text className="mt-0.5 text-sm text-zinc-300" numberOfLines={1}>
              {user.email}
            </Text>

            {/* Role Badge */}
            <View className="mt-2.5 flex-row items-center self-start rounded-full border border-primary/30 bg-primary/15 px-3 py-1">
              <View className="mr-1.5 h-2 w-2 rounded-full bg-primary" />
              <Text className="text-xs font-bold uppercase tracking-wider text-primary">
                {user.role}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
  }

  return (
    <View className="mb-6 rounded-2xl border border-white/20 bg-surface p-5 shadow-sm">
      <View className="flex-row items-center gap-4">
        {/* Guest Avatar with Barofy Neon border & icon */}
        <View className="bg-card h-14 w-14 items-center justify-center rounded-full border-2 border-primary shadow-sm">
          <Ionicons name="person" size={24} color="#1DB954" />
        </View>
        <View className="flex-1">
          <Text className="text-xl font-bold text-white">Welcome to Barofy</Text>
          <Text className="mt-1 text-sm leading-5 text-white">
            Sign in to track orders & save wishlist
          </Text>
        </View>
      </View>

      <TouchableOpacity
        onPress={() => router.push("/(auth)/login")}
        activeOpacity={0.85}
        className="mt-4 items-center justify-center rounded-full bg-primary py-3.5 shadow-md"
      >
        <Text numberOfLines={1} className="text-base font-bold tracking-wide text-black">
          Sign In / Register
        </Text>
      </TouchableOpacity>
    </View>
  );
}
