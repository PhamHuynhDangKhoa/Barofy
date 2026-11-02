import {
  DEFAULT_EXPLORE_FILTERS,
  ExploreFilters,
  toProductFilterParams,
} from "@/components/explore/types";
import { ProductFilterParams } from "@/types/product";
import { useMemo, useState } from "react";
import { useDebounce } from "./useDebounce";

export function useExploreFilters() {
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);

  const debouncedSearch = useDebounce(filters.search, 350);

  const filterParams = useMemo<ProductFilterParams>(() => {
    return toProductFilterParams({
      search: debouncedSearch,
      categoryId: filters.categoryId,
      minPrice: filters.minPrice,
      maxPrice: filters.maxPrice,
      sort: filters.sort,
    });
  }, [debouncedSearch, filters.categoryId, filters.minPrice, filters.maxPrice, filters.sort]);

  const hasActiveFilter = filters.sort !== "newest" || filters.minPrice > 0 || filters.maxPrice > 0;

  const hasFilters =
    Boolean(filters.search.trim()) || filters.categoryId !== "ALL" || hasActiveFilter;

  const updateFilters = (newValues: Partial<ExploreFilters>) => {
    setFilters((prev) => ({ ...prev, ...newValues }));
  };

  const resetFilters = () => {
    setFilters(DEFAULT_EXPLORE_FILTERS);
  };

  const openFilterModal = () => setIsFilterModalVisible(true);
  const closeFilterModal = () => setIsFilterModalVisible(false);

  return {
    filters,
    filterParams,
    isFilterModalVisible,
    hasActiveFilter,
    hasFilters,
    updateFilters,
    resetFilters,
    openFilterModal,
    closeFilterModal,
  };
}
