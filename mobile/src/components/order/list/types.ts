import { OrderStatus } from "@/types/order";

export type OrderFilterStatus = OrderStatus | "ALL";

export type OrderSortOption =
  "created_at_desc" | "created_at_asc" | "updated_at_desc" | "updated_at_asc";

export interface SortOptionItem {
  id: OrderSortOption;
  label: string;
}

export const ORDER_SORT_OPTIONS: SortOptionItem[] = [
  { id: "created_at_desc", label: "Đặt hàng: Mới nhất" },
  { id: "created_at_asc", label: "Đặt hàng: Cũ nhất" },
  { id: "updated_at_desc", label: "Cập nhật gần nhất" },
  { id: "updated_at_asc", label: "Cập nhật lâu nhất" },
];
