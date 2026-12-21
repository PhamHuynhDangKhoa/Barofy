import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OrderPaymentResponse, PaymentStatus } from "@/types/order";

export interface OrderPaymentSectionProps {
  payment: OrderPaymentResponse;
}

interface PaymentStatusConfig {
  label: string;
  badgeBorder: string;
}

const PAYMENT_STATUS_CONFIG: Record<PaymentStatus, PaymentStatusConfig> = {
  PAID: {
    label: "Đã thanh toán",
    badgeBorder: "border-emerald-500/40",
  },
  PENDING: {
    label: "Chưa thanh toán",
    badgeBorder: "border-amber-500/40",
  },
  REFUNDED: {
    label: "Đã hoàn tiền",
    badgeBorder: "border-purple-500/40",
  },
  CANCELLED: {
    label: "Đã hủy",
    badgeBorder: "border-zinc-700",
  },
  FAILED: {
    label: "Thất bại",
    badgeBorder: "border-rose-500/40",
  },
};

export function OrderPaymentSection({ payment }: OrderPaymentSectionProps) {
  const statusConfig = PAYMENT_STATUS_CONFIG[payment.status] ?? PAYMENT_STATUS_CONFIG.PENDING;

  return (
    <View className="mb-5">
      {/* Floating Header */}
      <View className="mb-2.5 flex-row items-center gap-1.5">
        <Ionicons name="card-outline" size={14} color="#1DB954" />
        <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Thông tin thanh toán
        </Text>
      </View>

      {/* Content Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        {/* Row 1: Payment Method */}
        <View className="flex-row items-center justify-between border-b border-white/5 pb-3">
          <Text className="text-sm text-zinc-400">Phương thức thanh toán</Text>
          <View className="flex-row items-center gap-1.5">
            <Ionicons
              name={payment.method === "STRIPE" ? "card" : "cash-outline"}
              size={15}
              color={payment.method === "STRIPE" ? "#6366F1" : "#A1A1AA"}
            />
            <Text className="text-sm font-semibold text-white">
              {payment.method === "STRIPE" ? "Stripe" : "Thanh toán khi nhận hàng"}
            </Text>
          </View>
        </View>

        {/* Row 2: Payment Status */}
        <View className="flex-row items-center justify-between pt-3">
          <Text className="text-sm text-zinc-400">Trạng thái thanh toán</Text>
          <View
            className={`rounded-full border bg-transparent px-2.5 py-0.5 ${statusConfig.badgeBorder}`}
          >
            <Text className="text-[11px] font-semibold text-white">{statusConfig.label}</Text>
          </View>
        </View>
      </View>
    </View>
  );
}
