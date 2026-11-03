export interface WishlistProductResponse {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  stock: number;
  isAvailable: boolean;
}

export interface WishlistItemResponse {
  id: string;
  addedAt: string;
  product: WishlistProductResponse;
}

export interface RemoveWishlistItemsRequest {
  productIds: string[];
}
