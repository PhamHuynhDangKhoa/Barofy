import React from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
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
import { useOrderDetail, useCancelOrder } from "@/hooks/useOrders";
import { confirm } from "@/store/useConfirmStore";

export default function OrderDetailScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{ id?: string }>();

  const { order, isLoading, isError, isRefetching, refetch } = useOrderDetail(params.id);
  const { cancelOrder, isPending: isCancelling } = useCancelOrder();

  const handleGoBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/(tabs)");
    }
  };

  const handlePayNow = () => {
    Toast.show({
      type: "info",
      text1: "Thanh toán ngay",
      text2: "Tính năng thanh toán Stripe đang được tích hợp",
    });
  };

  const handleCancel = () => {
    if (!order || isCancelling) return;

    confirm({
      title: "Hủy đơn hàng",
      message: `Bạn có chắc muốn hủy đơn hàng #${order.orderNumber}? Hành động này không thể hoàn tác.`,
      confirmText: "Hủy đơn",
      cancelText: "Giữ lại",
      onConfirm: () => {
        cancelOrder(order.id);
      },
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
            onPress={handleGoBack}
            activeOpacity={0.7}
            className="h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-surface shadow-sm"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={20} color="#FFFFFF" />
          </TouchableOpacity>

          <Text className="text-xl font-black tracking-tight text-white">Chi tiết đơn hàng</Text>
        </View>
      </View>

      <AuthGuard
        icon="receipt-outline"
        title="Đăng nhập để xem đơn hàng"
        subtitle="Vui lòng đăng nhập tài khoản để xem trạng thái và chi tiết đơn hàng này."
      >
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color="#1DB954" />
          </View>
        ) : isError || !order ? (
          <View className="flex-1 items-center justify-center px-6">
            <Ionicons name="alert-circle-outline" size={54} color="#71717A" />
            <Text className="mt-4 text-center text-lg font-bold text-white">
              Không tìm thấy đơn hàng
            </Text>
            <Text className="mt-1 text-center text-sm text-zinc-400">
              {
                "Không thể tải thông tin đơn hàng này.\nĐơn hàng có thể đã bị xóa hoặc mã không hợp lệ."
              }
            </Text>
            <TouchableOpacity
              onPress={handleGoBack}
              activeOpacity={0.8}
              className="mt-6 rounded-full bg-primary px-7 py-3.5 shadow-md"
            >
              <Text numberOfLines={1} className="text-sm font-bold text-black">
                Quay lại
              </Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <ScrollView
              showsVerticalScrollIndicator={false}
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
              isCancelling={isCancelling}
              onPayNow={handlePayNow}
              onCancel={handleCancel}
              onContinueShopping={handleContinueShopping}
            />
          </>
        )}
      </AuthGuard>
    </SafeAreaView>
  );
}
