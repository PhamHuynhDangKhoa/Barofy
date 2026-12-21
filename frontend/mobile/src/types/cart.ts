export interface CartProductResponse {
  id: string;
  name: string;
  imageUrl: string;
  price: number;
  stock: number;
}

export interface CartItemResponse {
  id: string;
  quantity: number;
  subtotal: number;
  isAvailable: boolean;
  product: CartProductResponse;
}

export interface CartResponse {
  id: string;
  totalQuantity: number;
  totalPrice: number;
  items: CartItemResponse[];
}

export interface AddToCartRequest {
  productId: string;
  quantity: number;
}

export interface UpdateCartItemRequest {
  quantity: number;
}

export interface RemoveCartItemsRequest {
  productIds: string[];
}

export interface GetSelectedCartItemsRequest {
  cartItemIds: string[];
}
