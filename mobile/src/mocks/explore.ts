import { CategorySummaryResponse } from "@/types/category";
import { ProductSummaryResponse } from "@/types/product";

export const MOCK_EXPLORE_CATEGORIES: CategorySummaryResponse[] = [
  {
    id: "cat-1",
    name: "Hoodies",
    imageUrl:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    description: "Heavyweight drop-shoulder hoodies with signature Barofy cyber aesthetic.",
  },
  {
    id: "cat-2",
    name: "T-Shirts",
    imageUrl:
      "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=600&q=80",
    description: "Premium acid-washed and boxy oversized graphic tees.",
  },
  {
    id: "cat-3",
    name: "Jackets",
    imageUrl:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80",
    description: "Technical windbreakers, reversible bombers, and puffers.",
  },
  {
    id: "cat-4",
    name: "Pants",
    imageUrl:
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
    description: "Multi-pocket cargo pants and utilitarian nylon bottoms.",
  },
  {
    id: "cat-5",
    name: "Caps",
    imageUrl:
      "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=600&q=80",
    description: "Structured dad caps, beanies, and tactical headwear.",
  },
  {
    id: "cat-6",
    name: "Accessories",
    imageUrl:
      "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80",
    description: "Crossbody bags, industrial belts, and metallic keychain drops.",
  },
];

export const MOCK_EXPLORE_PRODUCTS: ProductSummaryResponse[] = [
  {
    id: "prod-1",
    name: "Barofy Cyber Oversized Hoodie",
    category: {
      id: "cat-1",
      name: "Hoodies",
    },
    price: 650000,
    stock: 15,
    imageUrl:
      "https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=600&q=80",
    averageRating: 4.9,
    totalReviews: 42,
  },
  {
    id: "prod-2",
    name: "Acid Wash Heavyweight Graphic Tee",
    category: {
      id: "cat-2",
      name: "T-Shirts",
    },
    price: 380000,
    stock: 24,
    imageUrl:
      "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
    averageRating: 4.8,
    totalReviews: 29,
  },
  {
    id: "prod-3",
    name: "Tactical Multi-Pocket Cargo Pants",
    category: {
      id: "cat-4",
      name: "Pants",
    },
    price: 720000,
    stock: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=600&q=80",
    averageRating: 4.9,
    totalReviews: 18,
  },
  {
    id: "prod-4",
    name: "Neon Glow Tech Puffer Jacket",
    category: {
      id: "cat-3",
      name: "Jackets",
    },
    price: 950000,
    stock: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=600&q=80",
    averageRating: 5.0,
    totalReviews: 12,
  },
  {
    id: "prod-5",
    name: "Raw Edge Vintage Boxy Fit Tee",
    category: {
      id: "cat-2",
      name: "T-Shirts",
    },
    price: 350000,
    stock: 30,
    imageUrl:
      "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80",
    averageRating: 4.7,
    totalReviews: 16,
  },
  {
    id: "prod-6",
    name: "Distressed Vintage Zip-Up Hoodie",
    category: {
      id: "cat-1",
      name: "Hoodies",
    },
    price: 690000,
    stock: 0,
    imageUrl:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=600&q=80",
    averageRating: 4.8,
    totalReviews: 54,
  },
];
