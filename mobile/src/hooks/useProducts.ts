import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services/product";
import { ProductFilterParams } from "@/types/product";

export function useProducts(params?: ProductFilterParams, options?: { enabled?: boolean }) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => productService.getActiveProducts(params),
    enabled: options?.enabled,
    staleTime: 60 * 1000,
  });
}
