export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  image: string;
  category: string;
  badge?: "sale" | "new" | "hot";
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}
