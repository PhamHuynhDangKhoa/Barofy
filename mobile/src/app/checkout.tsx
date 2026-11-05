import React, { useState } from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import Toast from "react-native-toast-message";
import { AuthGuard } from "@/components/common/AuthGuard";
import { CheckoutAddressSection } from "@/components/checkout/CheckoutAddressSection";
import { CheckoutItemListSection } from "@/components/checkout/CheckoutItemListSection";
import {
  CheckoutPaymentMethodSection,
  PaymentMethod,
} from "@/components/checkout/CheckoutPaymentMethodSection";
import { CheckoutPricingSection } from "@/components/checkout/CheckoutPricingSection";
import { MOCK_CHECKOUT_CART } from "@/mocks/checkout";
import { MOCK_ADDRESSES } from "@/mocks/address";

export default function CheckoutScreen() {
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("STRIPE");

  const mockAddress = MOCK_ADDRESSES.find((item) => item.isDefault) ?? MOCK_ADDRESSES[0];
  const mockCart = MOCK_CHECKOUT_CART;

  const handlePlaceOrder = () => {
    Toast.show({
      type: "success",
      text1: "Mock Order Placed",
      text2: "Checkout UI simulation completed successfully!",
    });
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
          <CheckoutAddressSection address={mockAddress} onChange={() => router.push("/address")} />

          {/* Section 2: Order Items */}
          <CheckoutItemListSection items={mockCart.items} />

          {/* Section 3: Payment Method */}
          <CheckoutPaymentMethodSection
            selectedMethod={paymentMethod}
            onSelectMethod={setPaymentMethod}
          />

          {/* Section 4: Payment Breakdown */}
          <CheckoutPricingSection subtotal={mockCart.totalPrice} />
        </ScrollView>

        {/* Sticky Bottom Action Bar */}
        <View className="border-t border-white/10 bg-[#161616] px-4 py-3 pb-6">
          <TouchableOpacity
            activeOpacity={0.88}
            onPress={handlePlaceOrder}
            className="h-14 w-full flex-row items-center justify-center gap-2 rounded-full bg-primary shadow-xl"
            accessibilityLabel="Confirm and Pay"
          >
            <Ionicons name="lock-closed" size={17} color="#000000" />
            <Text className="text-base font-black tracking-tight text-black">Confirm & Pay</Text>
          </TouchableOpacity>
        </View>
      </AuthGuard>
    </SafeAreaView>
  );
}
