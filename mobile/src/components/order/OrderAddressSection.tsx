import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OrderShippingAddressResponse } from "@/types/order";

export interface OrderAddressSectionProps {
  address: OrderShippingAddressResponse;
}

export function OrderAddressSection({ address }: OrderAddressSectionProps) {
  const administrativeAddress = [address.ward, address.state, address.city]
    .filter(Boolean)
    .join(", ");

  const secondaryAddressText = address.zipCode
    ? `${administrativeAddress} - ${address.zipCode}`
    : administrativeAddress;

  return (
    <View className="mb-5">
      <View className="mb-2.5 flex-row items-center gap-1.5">
        <Ionicons name="location-outline" size={14} color="#1DB954" />
        <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Địa chỉ giao hàng
        </Text>
      </View>

      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        <View className="flex-row items-center justify-between">
          <Text className="text-base font-bold text-white">{address.fullName}</Text>
          <View className="flex-row items-center gap-1 rounded-md bg-white/5 px-2 py-0.5">
            <Ionicons name="call-outline" size={11} color="#A1A1AA" />
            <Text className="text-xs font-medium text-zinc-300">{address.phoneNumber}</Text>
          </View>
        </View>

        <Text className="mt-2 text-sm text-zinc-300">{address.streetAddress}</Text>

        {Boolean(secondaryAddressText) && (
          <Text className="mt-1 text-xs text-zinc-400">{secondaryAddressText}</Text>
        )}
      </View>
    </View>
  );
}
