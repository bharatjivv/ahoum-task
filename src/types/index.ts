export interface Product {
  id: string;
  name: string;
  price: number;
  unit: string;
  image: string;
  category: ProductCategory;
  brand?: string;
  description?: string;
  rating?: number;
  reviewCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface User {
  id: string;
  username: string;
  email: string;
  phone: string;
}

export enum ProductCategory {
  Eggs = "Eggs",
  NoodlesPasta = "Noodles & Pasta",
  ChipsCrisps = "Chips & Crisps",
  FastFood = "Fast Food",
  FreshFruitsVegetables = "Fresh Fruits & Vegetables",
  CookingOilGhee = "Cooking Oil & Ghee",
  MeatFish = "Meat & Fish",
  BakerySnacks = "Bakery & Snacks",
  DairyEggs = "Dairy & Eggs",
  Beverages = "Beverages",
}

export enum OrderStatus {
  Pending = "Pending",
  Accepted = "Accepted",
  InProgress = "InProgress",
  Delivered = "Delivered",
  Failed = "Failed",
}
