export type OrderStatus = "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";

export type PaymentMethod = "STRIPE" | "COD";

export type PaymentStatus = "PENDING" | "PAID" | "FAILED" | "CANCELLED" | "REFUNDED";

export interface OrderShippingAddressResponse {
  fullName: string;
  phoneNumber: string;
  streetAddress: string;
  ward: string;
  state: string;
  city: string;
  zipCode: string;
}

export interface OrderItemResponse {
  id: string;
  productId: string;
  productName: string;
  price: number;
  quantity: number;
  subtotal: number;
  productImage: string;
}

export interface OrderPricingResponse {
  subtotalAmount: number;
  shippingFee: number;
  taxAmount: number;
  totalAmount: number;
}

export interface OrderPaymentResponse {
  method: PaymentMethod;
  status: PaymentStatus;
}

export interface OrderTimelineResponse {
  createdAt: string;
  confirmedAt: string | null;
  shippedAt: string | null;
  deliveredAt: string | null;
  cancelledAt: string | null;
}

export interface OrderItemPreviewResponse {
  totalItems: number;
  firstItemName: string;
  firstItemImage: string;
}

export interface OrderDetailResponse {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  hasReviewed: boolean;
  shippingAddress: OrderShippingAddressResponse;
  items: OrderItemResponse[];
  pricing: OrderPricingResponse;
  payment: OrderPaymentResponse;
  timeline: OrderTimelineResponse;
}

export interface OrderSummaryResponse {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  hasReviewed: boolean;
  itemPreview: OrderItemPreviewResponse;
  pricing: OrderPricingResponse;
  payment: OrderPaymentResponse;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  addressId: string;
  paymentMethod: PaymentMethod;
  cartItemIds: string[];
}

export interface OrderFilterRequest {
  status?: OrderStatus;
  sort?: string;
}

export interface OrderStatusCountResponse {
  all: number;
  pending: number;
  confirmed: number;
  shipped: number;
  delivered: number;
  cancelled: number;
}
