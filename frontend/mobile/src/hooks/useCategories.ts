import { useQuery } from "@tanstack/react-query";
import { categoryService } from "@/services/category";

export function useCategories() {
  return useQuery({
    queryKey: ["categories"],
    queryFn: categoryService.getActiveCategories,
    staleTime: 5 * 60 * 1000,
  });
}
