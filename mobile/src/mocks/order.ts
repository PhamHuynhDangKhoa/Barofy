import {
  OrderDetailResponse,
  OrderShippingAddressResponse,
  OrderSummaryResponse,
} from "@/types/order";

const MOCK_SHIPPING_ADDRESS: OrderShippingAddressResponse = {
  fullName: "Nguyen Van An",
  phoneNumber: "0901234567",
  streetAddress: "123 Nguyen Hue Street",
  ward: "Ben Nghe Ward",
  state: "District 1",
  city: "Ho Chi Minh City",
  zipCode: "700000",
};

export const MOCK_ORDER_PENDING: OrderDetailResponse = {
  id: "order-pending-001",
  orderNumber: "ORD-20261105-0001",
  status: "PENDING",
  hasReviewed: false,
  shippingAddress: MOCK_SHIPPING_ADDRESS,
  items: [
    {
      id: "order-item-1",
      productId: "prod-1",
      productName: "Cyberpunk Oversized Acid Hoodie",
      price: 650000,
      quantity: 1,
      subtotal: 650000,
      productImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "order-item-2",
      productId: "prod-2",
      productName: "Heavy Metal Graphic Boxy Tee",
      price: 380000,
      quantity: 1,
      subtotal: 380000,
      productImage:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    },
  ],
  pricing: {
    subtotalAmount: 1030000,
    shippingFee: 15000,
    taxAmount: 72100,
    totalAmount: 1117100,
  },
  payment: {
    method: "STRIPE",
    status: "PENDING",
  },
  timeline: {
    createdAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    confirmedAt: null,
    shippedAt: null,
    deliveredAt: null,
    cancelledAt: null,
  },
};

export const MOCK_ORDER_CONFIRMED: OrderDetailResponse = {
  id: "order-confirmed-002",
  orderNumber: "ORD-20261105-0002",
  status: "CONFIRMED",
  hasReviewed: false,
  shippingAddress: MOCK_SHIPPING_ADDRESS,
  items: [
    {
      id: "order-item-3",
      productId: "prod-3",
      productName: "Tactical Multi-Pocket Cargo Pants",
      price: 720000,
      quantity: 1,
      subtotal: 720000,
      productImage:
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
    },
  ],
  pricing: {
    subtotalAmount: 720000,
    shippingFee: 30000,
    taxAmount: 50400,
    totalAmount: 800400,
  },
  payment: {
    method: "STRIPE",
    status: "PAID",
  },
  timeline: {
    createdAt: "2026-11-05T08:00:00Z",
    confirmedAt: "2026-11-05T08:02:15Z",
    shippedAt: null,
    deliveredAt: null,
    cancelledAt: null,
  },
};

export const MOCK_ORDER_SHIPPED: OrderDetailResponse = {
  id: "order-shipped-005",
  orderNumber: "ORD-20261105-0003",
  status: "SHIPPED",
  hasReviewed: false,
  shippingAddress: MOCK_SHIPPING_ADDRESS,
  items: [
    {
      id: "order-item-1",
      productId: "prod-1",
      productName: "Cyberpunk Oversized Acid Hoodie",
      price: 650000,
      quantity: 1,
      subtotal: 650000,
      productImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    },
    {
      id: "order-item-3",
      productId: "prod-3",
      productName: "Tactical Multi-Pocket Cargo Pants",
      price: 720000,
      quantity: 1,
      subtotal: 720000,
      productImage:
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
    },
  ],
  pricing: {
    subtotalAmount: 1370000,
    shippingFee: 15000,
    taxAmount: 95900,
    totalAmount: 1480900,
  },
  payment: {
    method: "STRIPE",
    status: "PAID",
  },
  timeline: {
    createdAt: "2026-11-04T09:00:00Z",
    confirmedAt: "2026-11-04T09:05:00Z",
    shippedAt: "2026-11-05T07:30:00Z",
    deliveredAt: null,
    cancelledAt: null,
  },
};

export const MOCK_ORDER_DELIVERED: OrderDetailResponse = {
  id: "order-delivered-003",
  orderNumber: "ORD-20261104-0099",
  status: "DELIVERED",
  hasReviewed: false,
  shippingAddress: MOCK_SHIPPING_ADDRESS,
  items: [
    {
      id: "order-item-1",
      productId: "prod-1",
      productName: "Cyberpunk Oversized Acid Hoodie",
      price: 650000,
      quantity: 1,
      subtotal: 650000,
      productImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    },
  ],
  pricing: {
    subtotalAmount: 650000,
    shippingFee: 30000,
    taxAmount: 45500,
    totalAmount: 725500,
  },
  payment: {
    method: "STRIPE",
    status: "PAID",
  },
  timeline: {
    createdAt: "2026-11-02T10:00:00Z",
    confirmedAt: "2026-11-02T10:05:00Z",
    shippedAt: "2026-11-03T14:00:00Z",
    deliveredAt: "2026-11-04T16:30:00Z",
    cancelledAt: null,
  },
};

export const MOCK_ORDER_CANCELLED: OrderDetailResponse = {
  id: "order-cancelled-004",
  orderNumber: "ORD-20261101-0012",
  status: "CANCELLED",
  hasReviewed: false,
  shippingAddress: MOCK_SHIPPING_ADDRESS,
  items: [
    {
      id: "order-item-2",
      productId: "prod-2",
      productName: "Heavy Metal Graphic Boxy Tee",
      price: 380000,
      quantity: 2,
      subtotal: 760000,
      productImage:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    },
  ],
  pricing: {
    subtotalAmount: 760000,
    shippingFee: 30000,
    taxAmount: 53200,
    totalAmount: 843200,
  },
  payment: {
    method: "COD",
    status: "CANCELLED",
  },
  timeline: {
    createdAt: "2026-11-01T11:00:00Z",
    confirmedAt: null,
    shippedAt: null,
    deliveredAt: null,
    cancelledAt: "2026-11-01T11:20:00Z",
  },
};

export const MOCK_ORDERS_MAP: Record<string, OrderDetailResponse> = {
  [MOCK_ORDER_PENDING.id]: MOCK_ORDER_PENDING,
  [MOCK_ORDER_CONFIRMED.id]: MOCK_ORDER_CONFIRMED,
  [MOCK_ORDER_SHIPPED.id]: MOCK_ORDER_SHIPPED,
  [MOCK_ORDER_DELIVERED.id]: MOCK_ORDER_DELIVERED,
  [MOCK_ORDER_CANCELLED.id]: MOCK_ORDER_CANCELLED,
};

export function getMockOrderDetail(id?: string): OrderDetailResponse {
  if (id && id in MOCK_ORDERS_MAP) {
    return MOCK_ORDERS_MAP[id];
  }
  return MOCK_ORDER_PENDING;
}

export const MOCK_ORDER_SUMMARIES: OrderSummaryResponse[] = [
  {
    id: MOCK_ORDER_PENDING.id,
    orderNumber: MOCK_ORDER_PENDING.orderNumber,
    status: MOCK_ORDER_PENDING.status,
    hasReviewed: MOCK_ORDER_PENDING.hasReviewed,
    itemPreview: {
      totalItems: 2,
      firstItemName: "Cyberpunk Oversized Acid Hoodie",
      firstItemImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    },
    pricing: MOCK_ORDER_PENDING.pricing,
    payment: MOCK_ORDER_PENDING.payment,
    createdAt: MOCK_ORDER_PENDING.timeline.createdAt,
    updatedAt: MOCK_ORDER_PENDING.timeline.createdAt,
  },
  {
    id: MOCK_ORDER_CONFIRMED.id,
    orderNumber: MOCK_ORDER_CONFIRMED.orderNumber,
    status: MOCK_ORDER_CONFIRMED.status,
    hasReviewed: MOCK_ORDER_CONFIRMED.hasReviewed,
    itemPreview: {
      totalItems: 1,
      firstItemName: "Tactical Multi-Pocket Cargo Pants",
      firstItemImage:
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
    },
    pricing: MOCK_ORDER_CONFIRMED.pricing,
    payment: MOCK_ORDER_CONFIRMED.payment,
    createdAt: MOCK_ORDER_CONFIRMED.timeline.createdAt,
    updatedAt: MOCK_ORDER_CONFIRMED.timeline.confirmedAt ?? MOCK_ORDER_CONFIRMED.timeline.createdAt,
  },
  {
    id: MOCK_ORDER_SHIPPED.id,
    orderNumber: MOCK_ORDER_SHIPPED.orderNumber,
    status: MOCK_ORDER_SHIPPED.status,
    hasReviewed: MOCK_ORDER_SHIPPED.hasReviewed,
    itemPreview: {
      totalItems: 2,
      firstItemName: "Cyberpunk Oversized Acid Hoodie",
      firstItemImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    },
    pricing: MOCK_ORDER_SHIPPED.pricing,
    payment: MOCK_ORDER_SHIPPED.payment,
    createdAt: MOCK_ORDER_SHIPPED.timeline.createdAt,
    updatedAt: MOCK_ORDER_SHIPPED.timeline.shippedAt ?? MOCK_ORDER_SHIPPED.timeline.createdAt,
  },
  {
    id: MOCK_ORDER_DELIVERED.id,
    orderNumber: MOCK_ORDER_DELIVERED.orderNumber,
    status: MOCK_ORDER_DELIVERED.status,
    hasReviewed: MOCK_ORDER_DELIVERED.hasReviewed,
    itemPreview: {
      totalItems: 1,
      firstItemName: "Cyberpunk Oversized Acid Hoodie",
      firstItemImage:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    },
    pricing: MOCK_ORDER_DELIVERED.pricing,
    payment: MOCK_ORDER_DELIVERED.payment,
    createdAt: MOCK_ORDER_DELIVERED.timeline.createdAt,
    updatedAt: MOCK_ORDER_DELIVERED.timeline.deliveredAt ?? MOCK_ORDER_DELIVERED.timeline.createdAt,
  },
  {
    id: MOCK_ORDER_CANCELLED.id,
    orderNumber: MOCK_ORDER_CANCELLED.orderNumber,
    status: MOCK_ORDER_CANCELLED.status,
    hasReviewed: MOCK_ORDER_CANCELLED.hasReviewed,
    itemPreview: {
      totalItems: 1,
      firstItemName: "Heavy Metal Graphic Boxy Tee",
      firstItemImage:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    },
    pricing: MOCK_ORDER_CANCELLED.pricing,
    payment: MOCK_ORDER_CANCELLED.payment,
    createdAt: MOCK_ORDER_CANCELLED.timeline.createdAt,
    updatedAt: MOCK_ORDER_CANCELLED.timeline.cancelledAt ?? MOCK_ORDER_CANCELLED.timeline.createdAt,
  },
];
