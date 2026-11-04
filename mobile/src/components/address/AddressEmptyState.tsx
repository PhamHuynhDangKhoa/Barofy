import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { AppButton } from "@/components/common/AppButton";

interface AddressEmptyStateProps {
  onAddNew: () => void;
}

export function AddressEmptyState({ onAddNew }: AddressEmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center px-6 py-16">
      {/* Icon Frame */}
      <View className="mb-4 h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-surface shadow-sm">
        <Ionicons name="location-outline" size={36} color="#71717A" />
      </View>

      {/* Title & Description */}
      <Text className="text-lg font-black tracking-tight text-white">No Addresses Saved</Text>
      <Text className="mt-1.5 text-center text-xs leading-5 text-zinc-400">
        <Text>You have not added any shipping addresses yet.</Text>
        {"\n"}
        <Text>Add an address now to make checkout faster and easier.</Text>
      </Text>

      {/* Action Button */}
      <View className="mt-6 w-full max-w-xs">
        <AppButton
          title="Add New Address"
          onPress={onAddNew}
          leftIcon="add-outline"
          className="shadow-sm"
        />
      </View>
    </View>
  );
}
