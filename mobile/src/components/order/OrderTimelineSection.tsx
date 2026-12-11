import React from "react";
import { View, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { OrderStatus, OrderTimelineResponse } from "@/types/order";
import { formatDateTime } from "@/utils/format";

export interface OrderTimelineSectionProps {
  status: OrderStatus;
  timeline: OrderTimelineResponse;
}

const ACTIVE_STEP_INDEX: Record<OrderStatus, number> = {
  PENDING: 1,
  CONFIRMED: 2,
  SHIPPED: 3,
  DELIVERED: 4,
  CANCELLED: -1,
};

const STEP_STYLES = {
  done: {
    icon: "checkmark" as const,
    color: "#1DB954",
    circle: "border-primary bg-transparent",
    line: "bg-primary/40",
  },
  active: {
    icon: "time" as const,
    color: "#FBBF24",
    circle: "border-amber-400 bg-transparent",
    line: "bg-white/10",
  },
  cancelled: {
    icon: "close" as const,
    color: "#FB7185",
    circle: "border-rose-500 bg-rose-500/10",
    line: "bg-white/10",
  },
  todo: {
    icon: null,
    color: "#71717A",
    circle: "border-zinc-700 bg-transparent",
    line: "bg-white/10",
  },
};

function getTimelineSteps(status: OrderStatus, timeline: OrderTimelineResponse) {
  const BASE_STEPS = [
    {
      title: "Đã đặt hàng",
      time: formatDateTime(timeline.createdAt),
      description: "Đơn hàng đã được tạo thành công",
    },
    {
      title: "Đã xác nhận thanh toán",
      time: formatDateTime(timeline.confirmedAt),
      description: "Thanh toán đã được xác thực",
    },
    {
      title: "Đang vận chuyển",
      time: formatDateTime(timeline.shippedAt),
      description: "Đơn hàng đã bàn giao cho đơn vị vận chuyển",
    },
    {
      title: "Giao hàng thành công",
      time: formatDateTime(timeline.deliveredAt),
      description: "Đơn hàng đã được giao đến địa chỉ nhận",
    },
  ];

  if (status === "CANCELLED") {
    return [
      ...BASE_STEPS.filter((step) => Boolean(step.time)).map((step) => ({
        ...step,
        state: "done" as const,
      })),
      {
        title: "Đơn hàng đã hủy",
        time: formatDateTime(timeline.cancelledAt ?? timeline.createdAt),
        description: timeline.confirmedAt
          ? "Đơn hàng đã hủy. Đang tiến hành hoàn tiền"
          : "Đơn hàng đã hủy",
        state: "cancelled" as const,
      },
    ];
  }

  const activeIdx = ACTIVE_STEP_INDEX[status];

  return BASE_STEPS.map((step, idx) => ({
    ...step,
    state: (idx < activeIdx ? "done" : idx === activeIdx ? "active" : "todo") as
      "done" | "active" | "todo",
  }));
}

export function OrderTimelineSection({ status, timeline }: OrderTimelineSectionProps) {
  const steps = getTimelineSteps(status, timeline);

  return (
    <View className="mb-5">
      <View className="mb-2.5 flex-row items-center gap-1.5">
        <Ionicons name="git-commit-outline" size={14} color="#1DB954" />
        <Text className="text-xs font-bold uppercase tracking-wider text-zinc-400">
          Tiến trình đơn hàng
        </Text>
      </View>

      <View className="overflow-hidden rounded-2xl border border-white/10 bg-surface p-4 shadow-sm">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          const style = STEP_STYLES[step.state];

          return (
            <View key={step.title} className="flex-row">
              {/* Left Column: Icon Indicator & Connecting Vertical Line */}
              <View className="items-center" style={{ width: 28 }}>
                <View
                  className={`h-6 w-6 items-center justify-center rounded-full border ${style.circle}`}
                >
                  {style.icon ? (
                    <Ionicons name={style.icon} size={12} color={style.color} />
                  ) : (
                    <View className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                  )}
                </View>

                {!isLast && (
                  <View className={`my-1 w-0.5 flex-1 ${style.line}`} style={{ minHeight: 32 }} />
                )}
              </View>

              {/* Right Column: Title, Description & Timestamp */}
              <View className={`flex-1 pl-3.5 ${!isLast ? "pb-5" : "pb-0.5"}`}>
                <View className="flex-row items-baseline justify-between gap-2">
                  <Text className="text-sm font-semibold text-white">{step.title}</Text>

                  {step.time && (
                    <Text className="text-[11px] font-medium text-zinc-400">{step.time}</Text>
                  )}
                </View>

                <Text className="mt-0.5 text-xs text-zinc-400">{step.description}</Text>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
