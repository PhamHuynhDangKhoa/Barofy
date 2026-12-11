import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AddressResponse } from "@/types/address";

export interface CheckoutAddressSectionProps {
  address?: AddressResponse | null;
  onChange?: () => void;
}

export function CheckoutAddressSection({ address, onChange }: CheckoutAddressSectionProps) {
  if (!address) {
    return (
      <View className="mb-5">
        {/* Floating Header */}
        <View className="mb-2.5 flex-row items-center gap-1.5">
          <Ionicons name="location-outline" size={14} color="#1DB954" />
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Địa chỉ giao hàng
          </Text>
        </View>

        {/* Empty Dashed Card */}
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onChange}
          className="flex-row items-center justify-center gap-2 rounded-2xl border border-dashed border-primary/40 bg-surface p-4 shadow-sm"
          accessibilityLabel="Thêm địa chỉ giao hàng"
        >
          <Ionicons name="add-circle" size={18} color="#1DB954" />
          <Text className="text-sm font-bold text-primary">Thêm địa chỉ giao hàng để tiếp tục</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const administrativeAddress = [address.ward, address.state, address.city]
    .filter(Boolean)
    .join(", ");

  const secondaryAddressText = address.zipCode
    ? `${administrativeAddress} • ${address.zipCode}`
    : administrativeAddress;

  return (
    <View className="mb-5">
      {/* Floating Header with Change Action */}
      <View className="mb-2.5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="location-outline" size={14} color="#1DB954" />
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Địa chỉ giao hàng
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={onChange}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          className="flex-row items-center gap-1"
          accessibilityLabel="Thay đổi địa chỉ giao hàng"
        >
          <Text className="text-xs font-bold text-primary">Thay đổi</Text>
          <Ionicons name="chevron-forward" size={12} color="#1DB954" />
        </TouchableOpacity>
      </View>

      {/* Content Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        {/* Recipient Name & Phone */}
        <View className="flex-row items-center gap-2">
          <Text className="text-base font-bold text-white">{address.fullName}</Text>
          <View className="h-1 w-1 rounded-full bg-zinc-600" />
          <Text className="text-sm font-medium text-zinc-400">{address.phoneNumber}</Text>
        </View>

        {/* Street Address */}
        <Text className="mt-1.5 text-sm font-semibold leading-5 text-white">
          {address.streetAddress}
        </Text>

        {/* Administrative Line */}
        <Text className="mt-0.5 text-xs leading-4 text-zinc-400">{secondaryAddressText}</Text>
      </View>
    </View>
  );
}
