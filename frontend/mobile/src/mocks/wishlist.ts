import { WishlistItemResponse } from "@/types/wishlist";

export const MOCK_WISHLIST_ITEMS: WishlistItemResponse[] = [
  {
    id: "wishlist-item-1",
    addedAt: new Date().toISOString(),
    product: {
      id: "prod-1",
      name: "Cyberpunk Oversized Acid Hoodie",
      imageUrl:
        "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
      price: 650000,
      stock: 12,
      isAvailable: true,
      category: {
        id: "cat-1",
        name: "Hoodies",
      },
    },
  },
  {
    id: "wishlist-item-2",
    addedAt: new Date().toISOString(),
    product: {
      id: "prod-2",
      name: "Heavy Metal Graphic Boxy Tee",
      imageUrl:
        "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
      price: 380000,
      stock: 4,
      isAvailable: true,
      category: {
        id: "cat-2",
        name: "T-Shirts",
      },
    },
  },
  {
    id: "wishlist-item-3",
    addedAt: new Date().toISOString(),
    product: {
      id: "prod-3",
      name: "Tactical Multi-Pocket Cargo Pants",
      imageUrl:
        "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
      price: 720000,
      stock: 8,
      isAvailable: true,
      category: {
        id: "cat-3",
        name: "Pants",
      },
    },
  },
  {
    id: "wishlist-item-4",
    addedAt: new Date().toISOString(),
    product: {
      id: "prod-4",
      name: "Distressed Denim Utility Vest",
      imageUrl:
        "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
      price: 550000,
      stock: 0,
      isAvailable: true,
      category: {
        id: "cat-4",
        name: "Outerwear",
      },
    },
  },
  {
    id: "wishlist-item-5",
    addedAt: new Date().toISOString(),
    product: {
      id: "prod-5",
      name: "Vintage Washed Flame Knit Sweater",
      imageUrl:
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80",
      price: 480000,
      stock: 6,
      isAvailable: false,
      category: {
        id: "cat-5",
        name: "Knitwear",
      },
    },
  },
];
