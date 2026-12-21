import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { confirm } from "@/store/useConfirmStore";
import { AddressResponse } from "@/types/address";
import { useDeleteAddress, useSetDefaultAddress } from "@/hooks/useAddresses";

interface AddressCardProps {
  address: AddressResponse;
  onEdit: () => void;
}

export function AddressCard({ address, onEdit }: AddressCardProps) {
  const { deleteAddress, isDeleting } = useDeleteAddress();
  const { setDefaultAddress, isSettingDefault } = useSetDefaultAddress();

  const getLabelIcon = (label: string): keyof typeof Ionicons.glyphMap => {
    const normalized = (label || "").trim().toLowerCase();
    if (normalized.includes("home") || normalized.includes("nhà")) return "home";
    if (
      normalized.includes("office") ||
      normalized.includes("văn phòng") ||
      normalized.includes("công ty")
    )
      return "briefcase";
    return "location-sharp";
  };

  const administrativeAddress = [address.ward, address.state, address.city]
    .filter(Boolean)
    .join(", ");

  const secondaryAddressText = address.zipCode
    ? `${administrativeAddress} - ${address.zipCode}`
    : administrativeAddress;

  const handleDelete = () => {
    confirm({
      title: "Xóa địa chỉ",
      message: "Bạn có chắc muốn xóa địa chỉ giao hàng này?",
      confirmText: "Xóa",
      onConfirm: () => {
        deleteAddress(address.id);
      },
    });
  };

  const handleSetDefault = () => {
    setDefaultAddress(address.id);
  };

  return (
    <View
      className={`mb-3.5 overflow-hidden rounded-2xl border p-4 shadow-sm ${
        address.isDefault ? "border-primary/50 bg-surface" : "border-white/10 bg-surface"
      }`}
    >
      {/* Top Row: Label Chip & Actions */}
      <View className="flex-row items-center justify-between">
        {/* Tag Pill */}
        <View className="flex-row items-center gap-1.5 rounded-full border border-white/15 bg-black/40 px-3 py-1">
          <Ionicons name={getLabelIcon(address.label)} size={12} color="#1DB954" />
          <Text className="text-[11px] font-bold uppercase tracking-wider text-white">
            {address.label}
          </Text>
        </View>

        {/* Action Buttons: Edit & Delete */}
        <View className="flex-row items-center gap-1.5">
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onEdit}
            disabled={isDeleting || isSettingDefault}
            className={`h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 ${
              isDeleting || isSettingDefault ? "opacity-50" : ""
            }`}
            accessibilityLabel="Edit address"
          >
            <Ionicons name="pencil-outline" size={14} color="#FFFFFF" />
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleDelete}
            disabled={isDeleting || isSettingDefault}
            className={`h-8 w-8 items-center justify-center rounded-full border border-red-500/20 bg-red-950/20 ${
              isDeleting || isSettingDefault ? "opacity-50" : ""
            }`}
            accessibilityLabel="Delete address"
          >
            {isDeleting ? (
              <ActivityIndicator size="small" color="#EF4444" />
            ) : (
              <Ionicons name="trash-outline" size={14} color="#EF4444" />
            )}
          </TouchableOpacity>
        </View>
      </View>

      {/* Recipient Information */}
      <View className="mt-3">
        <View className="flex-row items-center gap-2">
          <Text className="text-base font-black tracking-tight text-white">{address.fullName}</Text>
          <View className="h-1 w-1 rounded-full bg-zinc-500" />
          <Text className="text-base font-semibold text-zinc-400">{address.phoneNumber}</Text>
        </View>

        {/* Street Address (Standalone Row) */}
        <View className="mt-2.5 flex-row items-start gap-2">
          <Ionicons name="home-outline" size={16} color="#1DB954" style={{ marginTop: 2 }} />
          <Text className="flex-1 text-[15px] font-bold leading-5 text-white">
            {address.streetAddress}
          </Text>
        </View>

        {/* Supplementary Administrative Address (Ward, District, City, Zip) */}
        <View className="mt-1 flex-row items-center gap-2 pl-[24px]">
          <Text className="text-sm leading-5 text-zinc-300">{secondaryAddressText}</Text>
        </View>
      </View>

      {/* Bottom Default Status Row (Equal height for both default & non-default cards) */}
      <View className="mt-3.5 border-t border-white/5 pt-2.5">
        {address.isDefault ? (
          <View className="flex-row items-center gap-2">
            <Ionicons name="checkmark-circle" size={17} color="#1DB954" />
            <Text className="text-sm font-bold text-primary">Địa chỉ giao hàng mặc định</Text>
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={handleSetDefault}
            disabled={isDeleting || isSettingDefault}
            className="flex-row items-center gap-2"
          >
            {isSettingDefault ? (
              <ActivityIndicator size="small" color="#1DB954" />
            ) : (
              <Ionicons name="radio-button-off" size={17} color="#71717A" />
            )}
            <Text className="text-sm font-medium text-zinc-300">Đặt làm địa chỉ mặc định</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}
