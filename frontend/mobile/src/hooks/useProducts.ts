import { useInfiniteQuery, useQuery } from "@tanstack/react-query";
import { productService } from "@/services/product";
import { PaginationParams, ProductFilterParams, ProductSortOption } from "@/types/product";

export function useProducts(
  filter?: ProductFilterParams,
  pagination?: PaginationParams<ProductSortOption>,
  options?: { enabled?: boolean },
) {
  const query = useQuery({
    queryKey: ["products", filter, pagination],
    queryFn: async () => {
      const page = await productService.getActiveProducts(filter, pagination);
      return page.content;
    },
    enabled: options?.enabled,
    staleTime: 60 * 1000,
  });

  return {
    products: query.data ?? [],
    data: query.data ?? [],
    isLoading: query.isLoading,
    isRefetching: query.isRefetching,
    refetch: query.refetch,
  };
}

export function useInfiniteProducts(
  filter?: ProductFilterParams,
  sort?: ProductSortOption,
  pageSize = 10,
) {
  const query = useInfiniteQuery({
    queryKey: ["products", "infinite", filter, sort],
    queryFn: ({ pageParam = 0 }) =>
      productService.getActiveProducts(filter, {
        page: pageParam,
        size: pageSize,
        sort,
      }),
    initialPageParam: 0,
    getNextPageParam: (currentPage) => {
      if (currentPage.isLast || currentPage.pageNumber >= currentPage.totalPages - 1) {
        return undefined;
      }
      return currentPage.pageNumber + 1;
    },
    staleTime: 60 * 1000,
  });

  return {
    products: query.data?.pages.flatMap((page) => page.content) ?? [],
    totalElements: query.data?.pages[0]?.totalElements ?? 0,
    isLoading: query.isLoading,
    isFetchingNextPage: query.isFetchingNextPage,
    hasNextPage: query.hasNextPage,
    fetchNextPage: query.fetchNextPage,
    refetch: query.refetch,
    isRefetching: query.isRefetching,
  };
}
