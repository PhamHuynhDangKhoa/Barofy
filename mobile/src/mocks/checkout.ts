import { CartResponse } from "@/types/cart";

export const MOCK_CHECKOUT_CART: CartResponse = {
  id: "mock-checkout-cart-uuid-001",
  totalQuantity: 3,
  totalPrice: 1410000,
  items: [
    {
      id: "checkout-item-1",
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
      id: "checkout-item-2",
      quantity: 2,
      subtotal: 760000,
      isAvailable: true,
      product: {
        id: "prod-2",
        name: "Heavy Metal Graphic Boxy Tee",
        imageUrl:
          "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
        price: 380000,
        stock: 5,
      },
    },
  ],
};
