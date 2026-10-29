export interface ProductCategoryResponse {
  id: string;
  name: string;
}

export interface ProductSummaryResponse {
  id: string;
  name: string;
  category: ProductCategoryResponse;
  price: number;
  stock: number;
  imageUrl: string;
  averageRating: number;
  totalReviews: number;
}

export interface ProductDetailResponse {
  id: string;
  name: string;
  description: string;
  category: ProductCategoryResponse;
  price: number;
  stock: number;
  imageUrls: string[];
  averageRating: number;
  totalReviews: number;
}
