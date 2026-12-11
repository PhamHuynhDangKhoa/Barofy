import React from "react";
import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OrderStatus } from "@/types/order";

export interface OrderBottomActionBarProps {
  status: OrderStatus;
  isPendingAction?: boolean;
  isCancelling?: boolean;
  onPayNow?: () => void;
  onCancel?: () => void;
  onContinueShopping?: () => void;
}

export function OrderBottomActionBar({
  status,
  isPendingAction = false,
  isCancelling = false,
  onPayNow,
  onCancel,
  onContinueShopping,
}: OrderBottomActionBarProps) {
  const isBusy = isPendingAction || isCancelling;

  return (
    <View className="border-t border-white/10 bg-[#161616] px-4 py-3 pb-6">
      {status === "PENDING" && (
        <View className="flex-row items-center gap-3">
          {/* Secondary Action: Cancel Order (approx 32%) */}
          <TouchableOpacity
            activeOpacity={0.75}
            disabled={isBusy}
            onPress={onCancel}
            className="h-14 flex-[1] items-center justify-center rounded-full border border-white/15 bg-surface"
            accessibilityLabel="Cancel order"
          >
            {isCancelling ? (
              <ActivityIndicator size="small" color="#A1A1AA" />
            ) : (
              <Text className="text-xs font-bold text-zinc-400">Hủy đơn</Text>
            )}
          </TouchableOpacity>

          {/* Primary Action: Pay Now (approx 68%) */}
          <TouchableOpacity
            activeOpacity={0.88}
            disabled={isBusy}
            onPress={onPayNow}
            className="h-14 flex-[2.2] flex-row items-center justify-center gap-2 rounded-full bg-primary shadow-xl"
            accessibilityLabel="Pay now"
          >
            {isPendingAction ? (
              <ActivityIndicator size="small" color="#000000" />
            ) : (
              <>
                <Ionicons name="card" size={17} color="#000000" />
                <Text className="text-base font-black tracking-tight text-black">
                  Thanh toán ngay
                </Text>
              </>
            )}
          </TouchableOpacity>
        </View>
      )}

      {status === "CONFIRMED" && (
        <View className="flex-row items-center gap-3">
          {/* Secondary Action: Customer can still cancel in CONFIRMED status (approx 32%) */}
          <TouchableOpacity
            activeOpacity={0.75}
            disabled={isBusy}
            onPress={onCancel}
            className="h-14 flex-[1] items-center justify-center rounded-full border border-white/15 bg-surface"
            accessibilityLabel="Cancel order"
          >
            {isCancelling ? (
              <ActivityIndicator size="small" color="#A1A1AA" />
            ) : (
              <Text className="text-xs font-bold text-zinc-400">Hủy đơn</Text>
            )}
          </TouchableOpacity>

          {/* Primary Action: Continue Shopping (approx 68%) */}
          <TouchableOpacity
            activeOpacity={0.88}
            disabled={isBusy}
            onPress={onContinueShopping}
            className="h-14 flex-[2.2] flex-row items-center justify-center gap-2 rounded-full bg-primary shadow-xl"
            accessibilityLabel="Continue shopping"
          >
            <Ionicons name="bag-handle" size={17} color="#000000" />
            <Text className="text-base font-black tracking-tight text-black">Tiếp tục mua sắm</Text>
          </TouchableOpacity>
        </View>
      )}

      {(status === "SHIPPED" || status === "DELIVERED" || status === "CANCELLED") && (
        <TouchableOpacity
          activeOpacity={0.88}
          disabled={isBusy}
          onPress={onContinueShopping}
          className="h-14 w-full flex-row items-center justify-center gap-2 rounded-full bg-primary shadow-xl"
          accessibilityLabel="Continue shopping"
        >
          <Ionicons name="bag-handle" size={18} color="#000000" />
          <Text className="text-base font-black tracking-tight text-black">Tiếp tục mua sắm</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
