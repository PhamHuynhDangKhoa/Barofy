import { CartResponse, CartItemResponse } from "@/types/cart";

export const MOCK_CART_ITEMS: CartItemResponse[] = [
  {
    id: "cart-item-1",
    quantity: 1,
    subtotal: 650000,
    isAvailable: true,
    product: {
      id: "prod-1",
      name: "Cyberpunk Oversized Acid Hoodie",
      imageUrl:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
      price: 650000,
      stock: 12,
    },
  },
  {
    id: "cart-item-2",
    quantity: 2,
    subtotal: 760000,
    isAvailable: true,
    product: {
      id: "prod-2",
      name: "Heavy Metal Graphic Boxy Tee",
      imageUrl:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      price: 380000,
      stock: 3, // Low stock -> FOMO urgency badge (< 5)
    },
  },
  {
    id: "cart-item-3",
    quantity: 1,
    subtotal: 720000,
    isAvailable: true,
    product: {
      id: "prod-3",
      name: "Tactical Multi-Pocket Cargo Pants",
      imageUrl:
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
      price: 720000,
      stock: 8,
    },
  },
  {
    id: "cart-item-4",
    quantity: 1,
    subtotal: 550000,
    isAvailable: false, // Out of stock (stock: 0)
    product: {
      id: "prod-4",
      name: "Distressed Denim Utility Vest",
      imageUrl:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      price: 550000,
      stock: 0,
    },
  },
  {
    id: "cart-item-5",
    quantity: 1,
    subtotal: 480000,
    isAvailable: false,
    product: {
      id: "prod-5",
      name: "Vintage Washed Flame Knit Sweater",
      imageUrl:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
      price: 480000,
      stock: 14,
    },
  },
];

export const MOCK_CART: CartResponse = {
  id: "mock-cart-uuid-001",
  totalQuantity: 6,
  totalPrice: 3160000,
  items: MOCK_CART_ITEMS,
};
