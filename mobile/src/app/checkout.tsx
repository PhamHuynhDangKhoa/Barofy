import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter, useLocalSearchParams } from "expo-router";
import Toast from "react-native-toast-message";
import { AuthGuard } from "@/components/common/AuthGuard";
import { CheckoutAddressSection } from "@/components/checkout/CheckoutAddressSection";
import { CheckoutItemListSection } from "@/components/checkout/CheckoutItemListSection";
import {
  CheckoutPaymentMethodSection,
  PaymentMethod,
} from "@/components/checkout/CheckoutPaymentMethodSection";
import { CheckoutPricingSection } from "@/components/checkout/CheckoutPricingSection";
import { useDefaultAddress } from "@/hooks/useAddresses";
import { useSelectedCartItems } from "@/hooks/useCart";
import { useCreateOrder } from "@/hooks/useOrders";
import { getErrorMessage } from "@/constants/error";
import { usePricingConfig } from "@/hooks/useConfig";

export default function CheckoutScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ cartItemIds?: string }>();

  const { config: pricingConfig } = usePricingConfig();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("STRIPE");

  const cartItemIds = params.cartItemIds?.split(",").filter(Boolean) ?? [];

  const { defaultAddress, isLoading: isLoadingAddress } = useDefaultAddress();
  const {
    cart,
    items,
    isLoading: isLoadingCart,
    error: cartError,
  } = useSelectedCartItems(cartItemIds);

  const { createOrder, isPending: isPlacingOrder } = useCreateOrder();

  const isLoading = isLoadingAddress || isLoadingCart;

  const handlePlaceOrder = () => {
    if (isPlacingOrder) return;

    if (!defaultAddress) {
      Toast.show({
        type: "error",
        text1: "Missing Delivery Address",
        text2: "Please add or select a shipping address to proceed",
      });
      return;
    }

    createOrder(
      {
        addressId: defaultAddress.id,
        paymentMethod,
        cartItemIds,
      },
      {
        onSuccess: (newOrder) => {
          router.replace(`/order/${newOrder.id}`);
        },
      },
    );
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

          <Text className="text-xl font-black tracking-tight text-white">Checkout</Text>
        </View>
      </View>

      <AuthGuard
        icon="cart-outline"
        title="Sign in to Checkout"
        subtitle="Please log in to your account to review shipping information and complete your order."
      >
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1DB954" />
          </View>
        ) : cartError || items.length === 0 ? (
          <View className="flex-1 items-center justify-center px-6">
            <Ionicons name="bag-remove-outline" size={54} color="#71717A" />
            <Text className="mt-4 text-center text-lg font-bold text-white">
              {cartError ? "Failed to Load Items" : "No Items Selected"}
            </Text>
            <Text className="mt-1 text-center text-sm text-zinc-400">
              {cartError
                ? getErrorMessage(cartError)
                : "Your checkout list is empty. Please return to your bag to select items."}
            </Text>
            <TouchableOpacity
              onPress={() => router.back()}
              activeOpacity={0.8}
              className="mt-6 rounded-full bg-primary px-7 py-3.5 shadow-md"
            >
              <Text className="text-sm font-bold text-black">Return to Cart</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: 16,
                paddingTop: 16,
                paddingBottom: 24,
              }}
              className="flex-1"
            >
              {/* Section 1: Delivery Address */}
              <CheckoutAddressSection
                address={defaultAddress}
                onChange={() => router.push("/address")}
              />

              {/* Section 2: Order Items */}
              <CheckoutItemListSection items={items} />

              {/* Section 3: Payment Method */}
              <CheckoutPaymentMethodSection
                selectedMethod={paymentMethod}
                onSelectMethod={setPaymentMethod}
              />

              {/* Section 4: Payment Breakdown */}
              <CheckoutPricingSection subtotal={cart?.totalPrice ?? 0} config={pricingConfig} />
            </ScrollView>

            {/* Sticky Bottom Action Bar */}
            <View className="border-t border-white/10 bg-[#161616] px-4 py-3 pb-6">
              <TouchableOpacity
                activeOpacity={0.88}
                disabled={isPlacingOrder}
                onPress={handlePlaceOrder}
                className={`h-14 w-full flex-row items-center justify-center gap-2 rounded-full bg-primary shadow-xl ${
                  isPlacingOrder ? "opacity-60" : ""
                }`}
                accessibilityLabel="Confirm and Pay"
              >
                {isPlacingOrder ? (
                  <ActivityIndicator size="small" color="#000000" />
                ) : (
                  <>
                    <Ionicons name="lock-closed" size={17} color="#000000" />
                    <Text className="text-base font-black tracking-tight text-black">
                      Confirm & Pay
                    </Text>
                  </>
                )}
              </TouchableOpacity>
            </View>
          </>
        )}
      </AuthGuard>
    </SafeAreaView>
  );
}
