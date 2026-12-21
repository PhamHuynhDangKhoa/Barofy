import { OrderStatus, PaymentStatus } from "@/types/order";

export type ProductStockStatus = "IN_STOCK" | "LOW_STOCK" | "OUT_OF_STOCK" | "DISCONTINUED";

export interface RagProductCardResponse {
  id: string;
  name: string;
  price: number;
  stock: number;
  status: ProductStockStatus;
  imageUrl: string | null;
  rating: number;
  reviewsCount: number;
  categoryName: string | null;
}

export interface RagOrderCardResponse {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  paymentStatus: PaymentStatus;
  totalAmount: number;
  totalItems: number;
  firstItemName: string;
  firstItemImage: string | null;
  createdAt: string;
}

export interface RagChatResponse {
  reply: string;
  suggestedProducts: RagProductCardResponse[];
  suggestedOrders: RagOrderCardResponse[];
}

export type AiChatRole = "USER" | "ASSISTANT";

export interface AiChatMessage {
  id: string;
  role: AiChatRole;
  content: string;
  suggestedProducts?: RagProductCardResponse[];
  suggestedOrders?: RagOrderCardResponse[];
  createdAt: string;
}
