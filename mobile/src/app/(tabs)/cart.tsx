import React, { useState } from "react";
import { View, ScrollView, ActivityIndicator, RefreshControl } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { AuthGuard } from "@/components/common/AuthGuard";
import { CartSelectAllBar } from "@/components/cart/CartSelectAllBar";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { CartSummary } from "@/components/cart/CartSummary";
import { CartCheckoutButton } from "@/components/cart/CartCheckoutButton";
import { CartEmptyState } from "@/components/cart/CartEmptyState";
import { useCart, useRemoveCartItems, useClearCart } from "@/hooks/useCart";
import { confirm } from "@/store/useConfirmStore";
import { MOCK_PRICING_CONFIG } from "@/mocks/config";

export default function CartScreen() {
  const router = useRouter();

  // Fetch data Cart
  const { items, isLoading, isRefetching, refetch } = useCart();

  // Selection state
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const availableItems = items.filter((item) => item.isAvailable);
  const isAllSelected = availableItems.length > 0 && selectedIds.length === availableItems.length;

  // Bulk remove mutation
  const { removeItems, isPending: isRemovingItems } = useRemoveCartItems();
  const { clearCart, isPending: isClearing } = useClearCart();
  const isDeleting = isRemovingItems || isClearing;

  const handleToggleSelect = (itemId: string) => {
    if (isDeleting) return;
    setSelectedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    );
  };

  const handleToggleSelectAll = () => {
    if (isDeleting) return;
    setSelectedIds(isAllSelected ? [] : availableItems.map((item) => item.id));
  };

  // Financial breakdown & selected items
  const selectedItems = items.filter((item) => selectedIds.includes(item.id) && item.isAvailable);
  const selectedCount = selectedItems.length;
  const subtotal = selectedItems.reduce((sum, item) => sum + item.subtotal, 0);

  const handleRemoveSelected = () => {
    if (selectedIds.length === 0 || isDeleting) return;

    confirm({
      title: "Remove Items",
      message: `Are you sure you want to remove ${selectedIds.length} selected item${
        selectedIds.length > 1 ? "s" : ""
      } from your bag?`,
      confirmText: "Remove",
      onConfirm: () => {
        if (selectedIds.length === items.length) {
          clearCart(undefined, {
            onSuccess: () => setSelectedIds([]),
          });
        } else {
          const productIds = selectedItems.map((item) => item.product.id);
          removeItems(productIds, {
            onSuccess: () => setSelectedIds([]),
          });
        }
      },
    });
  };

  const handleCheckout = () => {
    if (selectedCount === 0) {
      Toast.show({
        type: "error",
        text1: "No Items Selected",
        text2: "Please select at least 1 item to proceed",
      });
      return;
    }

    router.push({
      pathname: "/checkout",
      params: { cartItemIds: selectedIds.join(",") },
    });
  };

  const hasItems = items.length > 0;

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Universal Screen Header */}
      <ScreenHeader
        title="Cart"
        subtitle="Review items & proceed to checkout"
        rightElement={
          <>
            <HeaderIconButton
              icon="receipt-outline"
              onPress={() => {
                Toast.show({
                  type: "info",
                  text1: "Orders",
                  text2: "Order history screen coming soon",
                });
              }}
              accessibilityLabel="Order History"
            />
            <HeaderIconButton
              icon="notifications-outline"
              hasBadge={true}
              accessibilityLabel="Notifications"
            />
          </>
        }
      />

      {/* Guarded Main Cart Content */}
      <AuthGuard
        icon="bag-handle-outline"
        title="Your Cart is Waiting"
        subtitle="Sign in to view items in your bag, sync across devices, and proceed to checkout."
      >
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1DB954" />
          </View>
        ) : hasItems ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: 8, paddingBottom: 36 }}
            className="flex-1 px-4"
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
            {/* Top Action Bar: Select All & Bulk Delete */}
            <CartSelectAllBar
              availableCount={availableItems.length}
              selectedCount={selectedIds.length}
              isDeleting={isDeleting}
              onToggleSelectAll={handleToggleSelectAll}
              onRemoveSelected={handleRemoveSelected}
            />

            {/* Cart Item Cards List */}
            <View className="mb-3">
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  isSelected={selectedIds.includes(item.id)}
                  onToggleSelect={handleToggleSelect}
                />
              ))}
            </View>

            {/* Order Summary with Subtotal & Freeship Tracker */}
            <CartSummary
              selectedCount={selectedCount}
              subtotal={subtotal}
              config={MOCK_PRICING_CONFIG}
            />

            {/* Standalone Primary Checkout Action */}
            <CartCheckoutButton selectedCount={selectedCount} onCheckout={handleCheckout} />
          </ScrollView>
        ) : (
          <ScrollView
            contentContainerStyle={{ flexGrow: 1 }}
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
            <CartEmptyState />
          </ScrollView>
        )}
      </AuthGuard>
    </SafeAreaView>
  );
}
