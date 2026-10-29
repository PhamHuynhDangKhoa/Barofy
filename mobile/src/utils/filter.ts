import { ProductSummaryResponse } from "@/types/product";

export interface ExploreFilters {
  search: string;
  categoryId: string;
  minPrice: number;
  maxPrice: number;
  sort: string;
}

export const DEFAULT_EXPLORE_FILTERS: ExploreFilters = {
  search: "",
  categoryId: "ALL",
  minPrice: 0,
  maxPrice: 0,
  sort: "featured",
};

export function filterProducts(
  products: ProductSummaryResponse[],
  filters: ExploreFilters,
): ProductSummaryResponse[] {
  if (!products || products.length === 0) return [];

  const query = filters.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const matchesSearch = !query || product.name.toLowerCase().includes(query);
    const matchesCategory =
      filters.categoryId === "ALL" || product.category.id === filters.categoryId;
    const matchesMinPrice = filters.minPrice <= 0 || product.price >= filters.minPrice;
    const matchesMaxPrice = filters.maxPrice <= 0 || product.price <= filters.maxPrice;

    return matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice;
  });

  return filtered.sort((a, b) => {
    switch (filters.sort) {
      case "price_asc":
        return a.price - b.price;
      case "price_desc":
        return b.price - a.price;
      case "rating":
        return b.averageRating - a.averageRating;
      case "featured":
      default:
        return 0;
    }
  });
}
