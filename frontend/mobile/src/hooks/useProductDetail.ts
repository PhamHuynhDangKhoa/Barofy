import { useQuery } from "@tanstack/react-query";
import { productService } from "@/services/product";

export function useProductDetail(id?: string) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => productService.getProductById(id!),
    enabled: Boolean(id),
    staleTime: 60 * 1000,
  });
}
