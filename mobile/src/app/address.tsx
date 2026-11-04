import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AuthGuard } from "@/components/common/AuthGuard";
import { AddressCard } from "@/components/address/AddressCard";
import { AddressEmptyState } from "@/components/address/AddressEmptyState";
import { AddressFormModal } from "@/components/address/AddressFormModal";
import { useAddresses } from "@/hooks/useAddresses";
import { AddressResponse } from "@/types/address";

export default function AddressScreen() {
  const router = useRouter();

  const { addresses, isLoading, isRefetching, refetch } = useAddresses();

  // Form modal state
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingAddress, setEditingAddress] = useState<AddressResponse | null>(null);

  const handleAddNew = () => {
    setEditingAddress(null);
    setIsFormVisible(true);
  };

  const handleEdit = (address: AddressResponse) => {
    setEditingAddress(address);
    setIsFormVisible(true);
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Navigation Header */}
      <View className="flex-row items-center border-b border-white/5 px-4 pb-3 pt-2">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.7}
            className="h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface shadow-sm"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <Text className="text-xl font-black tracking-tight text-white">Shipping Addresses</Text>
        </View>
      </View>

      <AuthGuard>
        {/* Content Body */}
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1DB954" />
          </View>
        ) : addresses.length === 0 ? (
          <AddressEmptyState onAddNew={handleAddNew} />
        ) : (
          <View className="flex-1">
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{ padding: 16, paddingBottom: 96 }}
              className="flex-1"
              refreshControl={
                <RefreshControl
                  refreshing={isRefetching}
                  onRefresh={() => {
                    refetch();
                  }}
                  tintColor="#1DB954"
                  colors={["#1DB954"]}
                />
              }
            >
              {/* Section Subtitle */}
              <View className="mb-3.5 flex-row items-center gap-2">
                <Ionicons name="location-outline" size={14} color="#1DB954" />
                <Text className="text-xs font-bold uppercase tracking-wider text-white">
                  Saved Delivery Locations
                </Text>
              </View>

              {/* Address Cards List */}
              {addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  onEdit={() => handleEdit(address)}
                />
              ))}
            </ScrollView>

            {/* Floating Action Button (FAB) at Bottom Right */}
            <TouchableOpacity
              activeOpacity={0.85}
              onPress={handleAddNew}
              className="absolute bottom-7 right-5 h-14 w-14 items-center justify-center rounded-full bg-primary shadow-xl"
              accessibilityLabel="Add new shipping address"
            >
              <Ionicons name="add" size={28} color="#000000" />
            </TouchableOpacity>
          </View>
        )}

        {/* Address Form Modal */}
        <AddressFormModal
          visible={isFormVisible}
          initialData={editingAddress}
          onClose={() => setIsFormVisible(false)}
        />
      </AuthGuard>
    </SafeAreaView>
  );
}
