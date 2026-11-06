import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  RefreshControl,
  ActivityIndicator,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { AuthGuard } from "@/components/common/AuthGuard";
import { OrderCard } from "@/components/order/list/OrderCard";
import { OrderStatusFilterTabs } from "@/components/order/list/OrderStatusFilterTabs";
import { OrderSortDropdown } from "@/components/order/list/OrderSortDropdown";
import { OrderListEmptyState } from "@/components/order/list/OrderListEmptyState";
import { OrderFilterStatus, OrderSortOption } from "@/components/order/list/types";
import { useOrders, useOrderStatusCounts } from "@/hooks/useOrders";
import { OrderFilterRequest } from "@/types/order";

export default function OrderListScreen() {
  const router = useRouter();
  const [selectedStatus, setSelectedStatus] = useState<OrderFilterStatus>("ALL");
  const [selectedSort, setSelectedSort] = useState<OrderSortOption>("created_at_desc");

  // Filter params sent to backend
  const filter: OrderFilterRequest = {
    status: selectedStatus === "ALL" ? undefined : selectedStatus,
    sort: selectedSort,
  };

  const { orders, isLoading, isRefetching, refetch } = useOrders(filter);
  const { counts, refetch: refetchCounts } = useOrderStatusCounts();

  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  const handleRefresh = () => {
    refetch();
    refetchCounts();
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Navigation Header */}
      <View className="flex-row items-center border-b border-white/5 px-4 pb-3 pt-2">
        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            onPress={handleGoBack}
            activeOpacity={0.7}
            className="h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface shadow-sm"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <Text className="text-xl font-black tracking-tight text-white">My Orders</Text>
        </View>
      </View>

      <AuthGuard
        icon="receipt-outline"
        title="Sign in to View Orders"
        subtitle="Please log in to your account to review your order history and tracking."
      >
        <View className="flex-1">
          {/* Horizontal Status Filter Tabs */}
          <View className="shrink-0">
            <OrderStatusFilterTabs
              selectedStatus={selectedStatus}
              onSelectStatus={setSelectedStatus}
              statusCounts={counts}
            />
          </View>

          {/* Sub-header: count & sort dropdown */}
          <View className="flex-row items-center justify-between px-4 py-2">
            <Text className="text-xs font-semibold text-zinc-400">
              {orders.length} {orders.length === 1 ? "order" : "orders"}
            </Text>

            <OrderSortDropdown selectedSort={selectedSort} onSelectSort={setSelectedSort} />
          </View>

          {/* Orders List or Initial Loading Spinner */}
          {isLoading && !isRefetching ? (
            <View className="flex-1 items-center justify-center">
              <ActivityIndicator size="large" color="#1DB954" />
            </View>
          ) : (
            <FlatList
              data={orders}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <OrderCard order={item} />}
              ItemSeparatorComponent={() => <View className="h-3" />}
              ListEmptyComponent={
                <OrderListEmptyState
                  filterStatus={selectedStatus}
                  onResetFilter={() => {
                    setSelectedStatus("ALL");
                    setSelectedSort("created_at_desc");
                  }}
                />
              }
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingTop: 8,
                paddingBottom: 24,
                flexGrow: 1,
              }}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={isRefetching}
                  onRefresh={handleRefresh}
                  tintColor="#1DB954"
                  colors={["#1DB954"]}
                />
              }
            />
          )}
        </View>
      </AuthGuard>
    </SafeAreaView>
  );
}
