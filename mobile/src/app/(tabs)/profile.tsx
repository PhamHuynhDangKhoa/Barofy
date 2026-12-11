import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { useAuthStore, authActions } from "@/store/useAuthStore";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { BrandFooter } from "@/components/common/BrandFooter";
import { ProfileCard } from "@/components/profile/ProfileCard";
import { ProfileMenuItem } from "@/components/profile/ProfileMenuItem";
import { confirm } from "@/store/useConfirmStore";

export default function ProfileScreen() {
  const router = useRouter();
  const user = useAuthStore((state) => state.user);

  const handleLogout = () => {
    confirm({
      title: "Đăng xuất",
      message: "Bạn có chắc muốn đăng xuất khỏi tài khoản?",
      confirmText: "Đăng xuất",
      onConfirm: async () => {
        await authActions.logout();
      },
    });
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Screen Header */}
      <ScreenHeader
        title="Tài khoản"
        subtitle="Cài đặt tài khoản & hoạt động đơn hàng"
        rightElement={
          <HeaderIconButton
            icon="notifications-outline"
            hasBadge={true}
            accessibilityLabel="Thông báo"
          />
        }
      />

      <ScrollView
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
        className="flex-1 px-4"
      >
        {/* User Card */}
        <ProfileCard user={user} />

        {/* Section 1: Orders & Activity */}
        <View className="mb-6">
          <Text className="mb-3 px-1 text-base font-bold uppercase tracking-wider text-white">
            Đơn hàng & Hoạt động
          </Text>
          <View className="overflow-hidden rounded-2xl border border-white/20 bg-surface">
            <ProfileMenuItem
              icon="receipt-outline"
              title="Đơn hàng của tôi"
              onPress={() => router.push("/order")}
            />
            <ProfileMenuItem
              icon="heart-outline"
              title="Danh sách yêu thích"
              onPress={() => router.push("/wishlist")}
            />
            <ProfileMenuItem
              icon="location-outline"
              title="Địa chỉ giao hàng"
              isLast={true}
              onPress={() => router.push("/address")}
            />
          </View>
        </View>

        {/* Section 2: About & Support */}
        <View className="mb-6">
          <Text className="mb-3 px-1 text-base font-bold uppercase tracking-wider text-white">
            Thông tin & Hỗ trợ
          </Text>
          <View className="overflow-hidden rounded-2xl border border-white/20 bg-surface">
            <ProfileMenuItem
              icon="information-circle-outline"
              title="Phiên bản ứng dụng"
              value="v1.0.0"
            />
            <ProfileMenuItem
              icon="headset-outline"
              title="Chăm sóc khách hàng"
              value="support@barofy.vn"
            />
            <ProfileMenuItem
              icon="shield-checkmark-outline"
              title="Chính sách bảo mật & Điều khoản"
              isLast={true}
            />
          </View>
        </View>

        {/* Logout Button (Only if logged in) */}
        {user ? (
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.75}
            className="flex-row items-center justify-center gap-2.5 rounded-2xl border border-red-500/25 bg-surface py-4 shadow-sm"
          >
            <Ionicons name="log-out-outline" size={20} color="#EF4444" />
            <Text className="text-base font-bold tracking-wide text-red-500">Đăng xuất</Text>
          </TouchableOpacity>
        ) : null}

        {/* Minimalist Brand Footer */}
        <BrandFooter />
      </ScrollView>
    </SafeAreaView>
  );
}
