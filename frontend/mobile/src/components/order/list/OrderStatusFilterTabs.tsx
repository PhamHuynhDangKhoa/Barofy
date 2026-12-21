import React from "react";
import { ScrollView, Text, TouchableOpacity } from "react-native";
import { OrderFilterStatus } from "./types";
import { OrderStatusCountResponse } from "@/types/order";

export interface OrderStatusFilterTabsProps {
  selectedStatus: OrderFilterStatus;
  onSelectStatus: (status: OrderFilterStatus) => void;
  statusCounts?: OrderStatusCountResponse;
}

const FILTER_TABS: {
  id: OrderFilterStatus;
  label: string;
  countKey: keyof OrderStatusCountResponse;
}[] = [
  { id: "ALL", label: "Tất cả", countKey: "all" },
  { id: "PENDING", label: "Chờ xác nhận", countKey: "pending" },
  { id: "CONFIRMED", label: "Đã xác nhận", countKey: "confirmed" },
  { id: "SHIPPED", label: "Đang giao", countKey: "shipped" },
  { id: "DELIVERED", label: "Đã giao", countKey: "delivered" },
  { id: "CANCELLED", label: "Đã hủy", countKey: "cancelled" },
];

export function OrderStatusFilterTabs({
  selectedStatus,
  onSelectStatus,
  statusCounts,
}: OrderStatusFilterTabsProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      contentContainerStyle={{
        paddingHorizontal: 16,
        gap: 8,
        alignItems: "center",
      }}
      className="py-2.5"
    >
      {FILTER_TABS.map((tab) => {
        const isSelected = selectedStatus === tab.id;
        const count = statusCounts?.[tab.countKey];

        return (
          <TouchableOpacity
            key={tab.id}
            activeOpacity={0.8}
            onPress={() => onSelectStatus(tab.id)}
            style={{
              backgroundColor: isSelected ? "#1DB954" : "#282828",
              borderColor: isSelected ? "#1DB954" : "rgba(255, 255, 255, 0.15)",
            }}
            className="h-9 flex-row items-center justify-center rounded-full border px-4 shadow-sm"
            accessibilityRole="tab"
            accessibilityState={{ selected: isSelected }}
          >
            <Text
              style={{
                color: isSelected ? "#000000" : "#FFFFFF",
                fontWeight: isSelected ? "800" : "600",
              }}
              className="text-xs uppercase"
            >
              {tab.label}
              {count !== undefined && count > 0 && (
                <Text
                  style={{
                    color: isSelected ? "#000000" : "#A1A1AA",
                    fontWeight: isSelected ? "700" : "600",
                  }}
                >
                  {` (${count})`}
                </Text>
              )}
            </Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}
