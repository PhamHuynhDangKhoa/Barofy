import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services/product";
import { ProductFilterParams } from "@/types/product";

export function useProducts(params?: ProductFilterParams) {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () => productService.getActiveProducts(params),
    staleTime: 60 * 1000,
  });
}
