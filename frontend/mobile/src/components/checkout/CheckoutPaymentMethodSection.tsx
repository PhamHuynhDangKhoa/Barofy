import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export type PaymentMethod = "STRIPE" | "COD";

export interface CheckoutPaymentMethodSectionProps {
  selectedMethod: PaymentMethod;
  onSelectMethod: (method: PaymentMethod) => void;
}

export function CheckoutPaymentMethodSection({
  selectedMethod,
  onSelectMethod,
}: CheckoutPaymentMethodSectionProps) {
  return (
    <View className="mb-5">
      {/* Floating Header */}
      <View className="mb-2.5 flex-row items-center justify-between">
        <View className="flex-row items-center gap-1.5">
          <Ionicons name="card-outline" size={14} color="#1DB954" />
          <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
            Phương thức thanh toán
          </Text>
        </View>

        <View className="flex-row items-center gap-1">
          <Ionicons name="shield-checkmark" size={11} color="#1DB954" />
          <Text className="text-[11px] font-bold text-primary">Bảo mật bởi Stripe</Text>
        </View>
      </View>

      {/* Content Card */}
      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface shadow-sm">
        {/* Credit / Debit Card (Stripe) */}
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => onSelectMethod("STRIPE")}
          className="flex-row items-center justify-between border-b border-white/5 p-4"
          accessibilityRole="radio"
          accessibilityState={{ selected: selectedMethod === "STRIPE" }}
        >
          <View className="flex-1 flex-row items-center gap-3">
            {/* Card Icon Box */}
            <View className="shadow-inner h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-black/60">
              <Ionicons name="card-outline" size={20} color="#FFFFFF" />
            </View>

            <View className="flex-1">
              <Text className="text-sm font-bold text-white">Thẻ tín dụng / Ghi nợ</Text>

              {/* Brand Logos */}
              <View className="mt-1 flex-row items-center gap-2">
                {/* Mastercard Overlapping Circles */}
                <View className="flex-row items-center">
                  <View
                    style={{
                      width: 13,
                      height: 13,
                      borderRadius: 6.5,
                      backgroundColor: "#EB001B",
                    }}
                  />
                  <View
                    style={{
                      width: 13,
                      height: 13,
                      borderRadius: 6.5,
                      backgroundColor: "#F79E1B",
                      marginLeft: -5,
                      opacity: 0.95,
                    }}
                  />
                </View>

                {/* Visa Text Logo */}
                <Text className="text-[11px] font-black italic tracking-tighter text-[#4361EE]">
                  VISA
                </Text>

                {/* Stripe Blurple Pill */}
                <View className="py-0.2 rounded bg-[#635BFF] px-1.5">
                  <Text className="text-[9px] font-black lowercase text-white">stripe</Text>
                </View>

                <Text className="text-[11px] text-zinc-500">• Mã hóa bảo mật</Text>
              </View>
            </View>
          </View>

          {/* Radio Indicator */}
          <View
            className={`h-5 w-5 items-center justify-center rounded-full border-2 ${
              selectedMethod === "STRIPE" ? "border-primary" : "border-zinc-600"
            }`}
          >
            {selectedMethod === "STRIPE" && (
              <View className="h-2.5 w-2.5 rounded-full bg-primary" />
            )}
          </View>
        </TouchableOpacity>

        {/* Cash on Delivery (COD) - Disabled / Coming Soon */}
        <View className="flex-row items-center justify-between p-4 opacity-45">
          <View className="flex-row items-center gap-3">
            <View className="h-10 w-10 items-center justify-center rounded-xl border border-white/5 bg-black/20">
              <Ionicons name="cash-outline" size={20} color="#71717A" />
            </View>

            <View>
              <View className="flex-row items-center gap-2">
                <Text className="text-sm font-bold text-zinc-400">Thanh toán COD</Text>
                <View className="rounded-full border border-white/5 bg-white/5 px-2 py-0.5">
                  <Text className="text-[9px] font-bold text-zinc-400">Sắp ra mắt</Text>
                </View>
              </View>
              <Text className="mt-0.5 text-xs text-zinc-500">Trả tiền mặt khi nhận hàng</Text>
            </View>
          </View>

          <View className="h-5 w-5 rounded-full border-2 border-zinc-700" />
        </View>
      </View>
    </View>
  );
}
