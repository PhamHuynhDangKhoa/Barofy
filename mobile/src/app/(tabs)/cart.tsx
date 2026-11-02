import React, { useState, useMemo } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { ScreenHeader, HeaderIconButton } from "@/components/common/ScreenHeader";
import { BrandFooter } from "@/components/common/BrandFooter";
import { AuthGuard } from "@/components/common/AuthGuard";
import { CartItemCard } from "@/components/cart/CartItemCard";
import { CartSummary } from "@/components/cart/CartSummary";
import { CartEmptyState } from "@/components/cart/CartEmptyState";
import { confirm } from "@/store/useConfirmStore";
import { MOCK_CART } from "@/mocks/cart";
import { MOCK_PRICING_CONFIG } from "@/mocks/config";
import { CartItemResponse } from "@/types/cart";

export default function CartScreen() {
  const [items, setItems] = useState<CartItemResponse[]>(MOCK_CART.items);

  // Default: select all items that are available in stock
  const [selectedIds, setSelectedIds] = useState<string[]>(() =>
    MOCK_CART.items.filter((i) => i.isAvailable).map((i) => i.id),
  );

  const availableItems = useMemo(() => items.filter((i) => i.isAvailable), [items]);

  const isAllSelected = useMemo(
    () =>
      availableItems.length > 0 && availableItems.every((item) => selectedIds.includes(item.id)),
    [availableItems, selectedIds],
  );

  // Selected items calculations
  const selectedItems = useMemo(
    () => items.filter((i) => selectedIds.includes(i.id) && i.isAvailable),
    [items, selectedIds],
  );

  const selectedCount = useMemo(
    () => selectedItems.reduce((acc, curr) => acc + curr.quantity, 0),
    [selectedItems],
  );

  const subtotal = useMemo(
    () => selectedItems.reduce((acc, curr) => acc + curr.subtotal, 0),
    [selectedItems],
  );

  // Toggle item selection
  const handleToggleSelect = (itemId: string) => {
    setSelectedIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId],
    );
  };

  // Toggle select all
  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(availableItems.map((i) => i.id));
    }
  };

  // Stepper handlers
  const handleIncrease = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId && item.quantity < item.product.stock) {
          const nextQuantity = item.quantity + 1;
          return {
            ...item,
            quantity: nextQuantity,
            subtotal: nextQuantity * item.product.price,
          };
        }
        return item;
      }),
    );
  };

  const handleDecrease = (itemId: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === itemId && item.quantity > 1) {
          const nextQuantity = item.quantity - 1;
          return {
            ...item,
            quantity: nextQuantity,
            subtotal: nextQuantity * item.product.price,
          };
        }
        return item;
      }),
    );
  };

  const handleRemove = (itemId: string) => {
    const itemToRemove = items.find((i) => i.id === itemId);
    setItems((prev) => prev.filter((i) => i.id !== itemId));
    setSelectedIds((prev) => prev.filter((id) => id !== itemId));

    if (itemToRemove) {
      Toast.show({
        type: "info",
        text1: "Removed from Bag",
        text2: itemToRemove.product.name,
      });
    }
  };

  const handleRemoveSelected = () => {
    if (selectedIds.length === 0) return;

    confirm({
      title: "Remove Items",
      message: `Are you sure you want to remove ${selectedItems.length} selected ${
        selectedItems.length === 1 ? "item" : "items"
      } from your bag?`,
      confirmText: "Remove",
      onConfirm: () => {
        const count = selectedItems.length;
        setItems((prev) => prev.filter((item) => !selectedIds.includes(item.id)));
        setSelectedIds([]);
        Toast.show({
          type: "info",
          text1: "Removed from Bag",
          text2: `${count} ${count === 1 ? "item" : "items"} removed`,
        });
      },
    });
  };

  const handleCheckout = () => {
    if (selectedItems.length === 0) {
      Toast.show({
        type: "error",
        text1: "No Items Selected",
        text2: "Please select at least 1 item to proceed",
      });
      return;
    }

    Toast.show({
      type: "success",
      text1: "Checkout",
      text2: `Proceeding to checkout with ${selectedCount} items...`,
    });
  };

  const hasItems = items.length > 0;
  const headerSubtitle = hasItems
    ? `${items.length} ${items.length === 1 ? "item" : "items"} in your bag`
    : "Review items & proceed to checkout";

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* Universal Screen Header */}
      <ScreenHeader
        title="Cart"
        subtitle={headerSubtitle}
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
        {hasItems ? (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingTop: 8, paddingBottom: 48 }}
            className="flex-1 px-4"
          >
            {/* Select All Bar */}
            <View className="mb-3 flex-row items-center justify-between px-1">
              <TouchableOpacity
                onPress={handleToggleSelectAll}
                activeOpacity={0.7}
                className="flex-row items-center gap-2.5"
              >
                <View
                  className={`h-5 w-5 items-center justify-center rounded-full border ${
                    isAllSelected ? "border-primary bg-primary" : "border-white/40 bg-transparent"
                  }`}
                >
                  {isAllSelected && <Ionicons name="checkmark" size={13} color="#000000" />}
                </View>
                <Text className="text-xs font-bold text-white">
                  Select All ({availableItems.length})
                </Text>
              </TouchableOpacity>

              {selectedItems.length > 0 ? (
                <TouchableOpacity
                  onPress={handleRemoveSelected}
                  activeOpacity={0.7}
                  className="flex-row items-center gap-1.5 rounded-lg border border-red-500/20 bg-red-500/10 px-2.5 py-1"
                >
                  <Ionicons name="trash-outline" size={13} color="#F87171" />
                  <Text className="text-xs font-semibold text-red-400">
                    Delete ({selectedItems.length})
                  </Text>
                </TouchableOpacity>
              ) : (
                <Text className="text-xs text-zinc-400">
                  Selected: <Text className="font-bold text-primary">0</Text>
                </Text>
              )}
            </View>

            {/* Cart Item Cards List */}
            <View className="mb-3">
              {items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  isSelected={selectedIds.includes(item.id)}
                  onToggleSelect={handleToggleSelect}
                  onIncrease={handleIncrease}
                  onDecrease={handleDecrease}
                  onRemove={handleRemove}
                />
              ))}
            </View>

            {/* Order Summary with Subtotal & Integrated Freeship Bar */}
            <CartSummary
              selectedCount={selectedCount}
              subtotal={subtotal}
              config={MOCK_PRICING_CONFIG}
              onCheckout={handleCheckout}
            />

            {/* Minimalist Brand Footer */}
            <BrandFooter />
          </ScrollView>
        ) : (
          <CartEmptyState />
        )}
      </AuthGuard>
    </SafeAreaView>
  );
}
