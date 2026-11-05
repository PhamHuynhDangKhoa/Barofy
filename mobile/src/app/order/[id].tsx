import React from "react";
import { View, Text, ScrollView, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { AuthGuard } from "@/components/common/AuthGuard";
import { OrderStatusHeader } from "@/components/order/OrderStatusHeader";
import { OrderTimelineSection } from "@/components/order/OrderTimelineSection";
import { OrderAddressSection } from "@/components/order/OrderAddressSection";
import { OrderItemListSection } from "@/components/order/OrderItemListSection";
import { OrderPaymentSection } from "@/components/order/OrderPaymentSection";
import { OrderPricingSection } from "@/components/order/OrderPricingSection";
import { OrderBottomActionBar } from "@/components/order/OrderBottomActionBar";
import { getMockOrderDetail } from "@/mocks/order";

export default function OrderDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();

  // Order data resolution (pending real API integration)
  const order = getMockOrderDetail(params.id);

  const handlePayNow = () => {
    Toast.show({
      type: "info",
      text1: "Pay Now",
      text2: "Stripe payment integration in progress",
    });
  };

  const handleCancel = () => {
    Toast.show({
      type: "info",
      text1: "Cancel Order",
      text2: "Order cancellation request submitted",
    });
  };

  const handleContinueShopping = () => {
    router.replace("/(tabs)");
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

          <Text className="text-xl font-black tracking-tight text-white">Order Details</Text>
        </View>
      </View>

      <AuthGuard
        icon="receipt-outline"
        title="Sign in to View Order"
        subtitle="Please log in to your account to review this order's status and tracking details."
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
          {/* Section 1: Order Status Banner & Reference */}
          <OrderStatusHeader orderNumber={order.orderNumber} status={order.status} />

          {/* Section 2: Order Lifecycle Stepper Timeline */}
          <OrderTimelineSection status={order.status} timeline={order.timeline} />

          {/* Section 3: Delivery Address Snapshot */}
          <OrderAddressSection address={order.shippingAddress} />

          {/* Section 4: Ordered Items Snapshot */}
          <OrderItemListSection items={order.items} />

          {/* Section 5: Payment Information */}
          <OrderPaymentSection payment={order.payment} />

          {/* Section 6: Pricing Breakdown */}
          <OrderPricingSection pricing={order.pricing} />
        </ScrollView>

        {/* Dynamic Bottom Action Bar */}
        <OrderBottomActionBar
          status={order.status}
          onPayNow={handlePayNow}
          onCancel={handleCancel}
          onContinueShopping={handleContinueShopping}
        />
      </AuthGuard>
    </SafeAreaView>
  );
}
