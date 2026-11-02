import { ProductFilterParams, ProductSortOption } from "@/types/product";

export interface ExploreFilters {
  search: string;
  categoryId: string;
  minPrice: number;
  maxPrice: number;
  sort: ProductSortOption | "newest";
}

export const DEFAULT_EXPLORE_FILTERS: ExploreFilters = {
  search: "",
  categoryId: "ALL",
  minPrice: 0,
  maxPrice: 0,
  sort: "newest",
};

export function toProductFilterParams(filters?: ExploreFilters): ProductFilterParams {
  if (!filters) return {};
  const params: ProductFilterParams = {};

  const search = filters.search?.trim();
  if (search) params.search = search;

  if (filters.categoryId && filters.categoryId !== "ALL") {
    params.categoryId = filters.categoryId;
  }

  if (filters.minPrice > 0) params.minPrice = filters.minPrice;
  if (filters.maxPrice > 0) params.maxPrice = filters.maxPrice;

  if (filters.sort && filters.sort !== "newest") {
    params.sort = filters.sort;
  }

  return params;
}
