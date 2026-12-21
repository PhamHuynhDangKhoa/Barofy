export interface WishlistCategoryResponse {
  id: string;
  name: string;
}

export interface WishlistProductResponse {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  stock: number;
  isAvailable: boolean;
  category?: WishlistCategoryResponse;
}

export interface WishlistItemResponse {
  id: string;
  addedAt: string;
  product: WishlistProductResponse;
}

export interface RemoveWishlistItemsRequest {
  productIds: string[];
}
