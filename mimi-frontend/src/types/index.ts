// User Types
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  dateOfBirth?: string;
  address?: Address;
  babyAge?: 'expecting' | 'under_6_months' | 'over_6_months';
  role: 'buyer' | 'seller' | 'admin';
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Address {
  street: string;
  ward: string;
  district: string;
  city: string;
  zipCode?: string;
}

// Product Types
export interface Product {
  id: string;
  name: string;
  description: string;
  images: string[];
  price: number;
  rentPrice?: number;
  category: ProductCategory;
  condition: 'new' | 'like_new' | 'good' | 'fair';
  ageRange: string[];
  brand?: string;
  size?: string;
  color?: string;
  isForRent: boolean;
  isForSale: boolean;
  stock: number;
  sellerId: string;
  seller: User;
  status: 'active' | 'sold' | 'rented' | 'inactive';
  certificate?: string; // URL to certificate image
  createdAt: string;
  updatedAt: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  slug: string;
  icon?: string;
  parentId?: string;
}

// Cart & Order Types
export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  type: 'buy' | 'rent';
  rentDuration?: number; // days
}

export interface Order {
  id: string;
  userId: string;
  user: User;
  items: OrderItem[];
  totalAmount: number;
  shippingAddress: Address;
  shippingMethod: ShippingMethod;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  orderStatus: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  trackingNumber?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface OrderItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  type: 'buy' | 'rent';
  rentDuration?: number;
}

export interface ShippingMethod {
  id: string;
  name: string;
  price: number;
  estimatedDays: number;
}

export interface PaymentMethod {
  id: string;
  name: string;
  type: 'cod' | 'momo' | 'vnpay' | 'zalopay';
  icon?: string;
}

// Social Types
export interface Post {
  id: string;
  userId: string;
  user: User;
  content: string;
  images?: string[];
  likes: Like[];
  comments: Comment[];
  likesCount: number;
  commentsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Like {
  id: string;
  userId: string;
  user: User;
  postId: string;
  createdAt: string;
}

export interface Comment {
  id: string;
  userId: string;
  user: User;
  postId: string;
  content: string;
  parentId?: string; // for replies
  replies?: Comment[];
  createdAt: string;
  updatedAt: string;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: string[];
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  phone?: string;
  babyAge?: 'expecting' | 'under_6_months' | 'over_6_months';
}

export interface ProductForm {
  name: string;
  description: string;
  images: File[];
  price: number;
  rentPrice?: number;
  categoryId: string;
  condition: 'new' | 'like_new' | 'good' | 'fair';
  ageRange: string[];
  brand?: string;
  size?: string;
  color?: string;
  isForRent: boolean;
  isForSale: boolean;
  stock: number;
  certificate?: File;
}

// Filter Types
export interface ProductFilters {
  category?: string;
  condition?: string[];
  priceRange?: [number, number];
  ageRange?: string[];
  brand?: string[];
  isForRent?: boolean;
  isForSale?: boolean;
  search?: string;
  sortBy?: 'newest' | 'price_low' | 'price_high' | 'popular';
}