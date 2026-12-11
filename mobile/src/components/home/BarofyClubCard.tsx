import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export function BarofyClubCard() {
  return (
    <View className="mt-8 px-4">
      <TouchableOpacity
        activeOpacity={0.9}
        className="relative overflow-hidden rounded-3xl border border-primary/30 bg-surface p-5 shadow-xl"
      >
        {/* Subtle Accent Glow */}
        <View className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-primary/10" />

        {/* Top Tag & Logo */}
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center gap-1.5">
            <Ionicons name="diamond" size={16} color="#1DB954" />
            <Text className="text-xs font-black uppercase tracking-widest text-primary">
              BAROFY CLUB // VIP
            </Text>
          </View>
          <View className="rounded-full bg-primary/20 px-2 py-0.5">
            <Text className="text-[10px] font-black uppercase text-primary">ĐẶC QUYỀN VIP</Text>
          </View>
        </View>

        {/* Title & Copy */}
        <Text className="mt-3 text-lg font-black tracking-tight text-white">
          Giảm ngay 10% cho đơn hàng đầu tiên
        </Text>
        <Text className="mt-1 text-xs font-medium leading-relaxed text-zinc-400">
          Tham gia Barofy Club để nhận thông báo ưu đãi sớm, sản phẩm mở bán sớm và ưu tiên giao
          hàng.
        </Text>

        {/* Feature Pills with Vector Icons */}
        <View className="mt-4 flex-row flex-wrap gap-2">
          <View className="flex-row items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5">
            <Ionicons name="flash-outline" size={12} color="#1DB954" />
            <Text className="text-[10px] font-semibold text-zinc-300">Ưu đãi sớm</Text>
          </View>
          <View className="flex-row items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5">
            <Ionicons name="cube-outline" size={12} color="#1DB954" />
            <Text className="text-[10px] font-semibold text-zinc-300">Miễn phí ship</Text>
          </View>
          <View className="flex-row items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1.5">
            <Ionicons name="gift-outline" size={12} color="#1DB954" />
            <Text className="text-[10px] font-semibold text-zinc-300">Quà tặng thành viên</Text>
          </View>
        </View>

        {/* Action Button Row */}
        <View className="mt-5 flex-row items-center justify-between border-t border-white/10 pt-3">
          <Text className="text-[11px] font-bold text-zinc-400">
            Miễn phí đăng ký • Kích hoạt ngay
          </Text>
          <View className="flex-row items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5">
            <Text className="text-xs font-black uppercase tracking-wider text-black">
              Tham gia ngay
            </Text>
            <Ionicons name="arrow-forward" size={12} color="#000000" />
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
