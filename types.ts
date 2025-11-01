
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  salePrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  imageUrl: string;
  images: string[];
  description: string;
  isFeatured?: boolean;
  isTrending?: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  total: number;
  status: 'Pending' | 'Shipped' | 'Delivered' | 'Cancelled';
  items: CartItem[];
}

export interface Category {
  id: string;
  name: string;
}

export interface User {
    id: number;
    name: string;
    email: string;
    isAdmin: boolean;
}
