import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";

export default function CartScreen() {
  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Screen Header */}
      <ScreenHeader
        title="Cart"
        subtitle="Review items & proceed to checkout"
        rightElement={
          <>
            <HeaderIconButton icon="trash-outline" accessibilityLabel="Clear All" />
            <HeaderIconButton
              icon="notifications-outline"
              hasBadge={true}
              accessibilityLabel="Notifications"
            />
          </>
        }
      />

      {/* Cart Content Placeholder */}
      <View className="flex-1 items-center justify-center px-4">
        <View className="h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-surface">
          <Ionicons name="bag-handle-outline" size={32} color="#71717A" />
        </View>
        <Text className="mt-4 text-base font-bold text-zinc-300">Your bag is empty</Text>
        <Text className="mt-1 text-center text-xs text-zinc-500">
          Explore our latest drops and add items to your cart.
        </Text>
      </View>
    </SafeAreaView>
  );
}
