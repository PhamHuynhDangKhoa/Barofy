import {
  DEFAULT_EXPLORE_FILTERS,
  ExploreFilters,
  toProductFilterParams,
} from "@/components/explore/types";
import { ProductFilterParams } from "@/types/product";
import { useMemo, useState } from "react";

export function useExploreFilters() {
  const [filters, setFilters] = useState<ExploreFilters>(DEFAULT_EXPLORE_FILTERS);
  const [isFilterModalVisible, setIsFilterModalVisible] = useState(false);

  const filterParams = useMemo<ProductFilterParams>(() => {
    return toProductFilterParams(filters);
  }, [filters]);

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
