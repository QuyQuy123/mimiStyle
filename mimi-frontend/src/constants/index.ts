// App Constants
export const APP_NAME = 'MiMi';
export const APP_DESCRIPTION = 'Marketplace đồ cho mẹ và bé - Mua bán & cho thuê';

// API Endpoints
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const API_ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  REFRESH: '/auth/refresh',
  LOGOUT: '/auth/logout',
  
  // Users
  PROFILE: '/users/profile',
  UPDATE_PROFILE: '/users/profile',
  
  // Products
  PRODUCTS: '/products',
  PRODUCT_DETAIL: (id: string) => `/products/${id}`,
  CATEGORIES: '/categories',
  
  // Cart & Orders
  CART: '/cart',
  ORDERS: '/orders',
  ORDER_DETAIL: (id: string) => `/orders/${id}`,
  
  // Social
  POSTS: '/posts',
  POST_DETAIL: (id: string) => `/posts/${id}`,
  LIKE_POST: (id: string) => `/posts/${id}/like`,
  COMMENT_POST: (id: string) => `/posts/${id}/comments`,
  
  // Seller
  SELLER_PRODUCTS: '/seller/products',
  SELLER_ORDERS: '/seller/orders',
  SELLER_STATS: '/seller/stats',
} as const;

// Product Categories
export const PRODUCT_CATEGORIES = [
  {
    id: 'clothing',
    name: 'Quần áo',
    icon: '👕',
    subcategories: [
      { id: 'baby-clothes', name: 'Quần áo bé' },
      { id: 'maternity', name: 'Đồ bầu' },
      { id: 'shoes', name: 'Giày dép' },
    ]
  },
  {
    id: 'toys',
    name: 'Đồ chơi',
    icon: '🧸',
    subcategories: [
      { id: 'educational', name: 'Đồ chơi giáo dục' },
      { id: 'stuffed-animals', name: 'Thú nhồi bông' },
      { id: 'puzzles', name: 'Xếp hình' },
    ]
  },
  {
    id: 'feeding',
    name: 'Đồ ăn dặm',
    icon: '🍼',
    subcategories: [
      { id: 'bottles', name: 'Bình sữa' },
      { id: 'high-chairs', name: 'Ghế ăn dặm' },
      { id: 'utensils', name: 'Dụng cụ ăn' },
    ]
  },
  {
    id: 'gear',
    name: 'Đồ dùng',
    icon: '🚼',
    subcategories: [
      { id: 'strollers', name: 'Xe đẩy' },
      { id: 'car-seats', name: 'Ghế ô tô' },
      { id: 'carriers', name: 'Địu em bé' },
    ]
  },
  {
    id: 'health',
    name: 'Sức khỏe',
    icon: '🏥',
    subcategories: [
      { id: 'thermometers', name: 'Nhiệt kế' },
      { id: 'monitors', name: 'Máy theo dõi' },
      { id: 'first-aid', name: 'Y tế' },
    ]
  },
] as const;

// Baby Age Ranges
export const BABY_AGE_OPTIONS = [
  { value: 'expecting', label: 'Sắp sinh' },
  { value: 'under_6_months', label: 'Dưới 6 tháng' },
  { value: 'over_6_months', label: 'Trên 6 tháng' },
] as const;

export const PRODUCT_AGE_RANGES = [
  '0-3 tháng',
  '3-6 tháng',
  '6-12 tháng',
  '1-2 tuổi',
  '2-3 tuổi',
  '3-5 tuổi',
  'Mẹ bầu',
  'Mẹ sau sinh',
] as const;

// Product Conditions
export const PRODUCT_CONDITIONS = [
  { value: 'new', label: 'Mới 100%', color: 'success' },
  { value: 'like_new', label: 'Như mới', color: 'primary' },
  { value: 'good', label: 'Tốt', color: 'secondary' },
  { value: 'fair', label: 'Khá', color: 'warning' },
] as const;

// Order Status
export const ORDER_STATUS = [
  { value: 'pending', label: 'Chờ xác nhận', color: 'warning' },
  { value: 'confirmed', label: 'Đã xác nhận', color: 'primary' },
  { value: 'processing', label: 'Đang chuẩn bị', color: 'secondary' },
  { value: 'shipped', label: 'Đang giao', color: 'accent' },
  { value: 'delivered', label: 'Đã giao', color: 'success' },
  { value: 'cancelled', label: 'Đã hủy', color: 'error' },
] as const;

// Payment Methods
export const PAYMENT_METHODS = [
  {
    id: 'cod',
    name: 'Thanh toán khi nhận hàng (COD)',
    type: 'cod',
    icon: '💵',
    description: 'Thanh toán bằng tiền mặt khi nhận hàng'
  },
  {
    id: 'momo',
    name: 'Ví MoMo',
    type: 'momo',
    icon: '📱',
    description: 'Thanh toán qua ví điện tử MoMo'
  },
  {
    id: 'vnpay',
    name: 'VNPay',
    type: 'vnpay',
    icon: '💳',
    description: 'Thanh toán qua VNPay (ATM/Visa/Master)'
  },
  {
    id: 'zalopay',
    name: 'ZaloPay',
    type: 'zalopay',
    icon: '⚡',
    description: 'Thanh toán qua ví ZaloPay'
  },
] as const;

// Shipping Methods
export const SHIPPING_METHODS = [
  {
    id: 'standard',
    name: 'Giao hàng tiêu chuẩn',
    price: 30000,
    estimatedDays: 3,
    description: '3-5 ngày làm việc'
  },
  {
    id: 'express',
    name: 'Giao hàng nhanh',
    price: 50000,
    estimatedDays: 1,
    description: '1-2 ngày làm việc'
  },
  {
    id: 'same_day',
    name: 'Giao trong ngày',
    price: 80000,
    estimatedDays: 0,
    description: 'Trong vòng 24h (khu vực nội thành)'
  },
] as const;

// Vietnamese Cities
export const VIETNAM_CITIES = [
  'Hà Nội',
  'TP. Hồ Chí Minh',
  'Đà Nẵng',
  'Hải Phòng',
  'Cần Thơ',
  'An Giang',
  'Bà Rịa - Vũng Tàu',
  'Bắc Giang',
  'Bắc Kạn',
  'Bạc Liêu',
  'Bắc Ninh',
  'Bến Tre',
  'Bình Định',
  'Bình Dương',
  'Bình Phước',
  'Bình Thuận',
  'Cà Mau',
  'Cao Bằng',
  'Đắk Lắk',
  'Đắk Nông',
  'Điện Biên',
  'Đồng Nai',
  'Đồng Tháp',
  'Gia Lai',
  'Hà Giang',
  'Hà Nam',
  'Hà Tĩnh',
  'Hải Dương',
  'Hậu Giang',
  'Hòa Bình',
  'Hưng Yên',
  'Khánh Hòa',
  'Kiên Giang',
  'Kon Tum',
  'Lai Châu',
  'Lâm Đồng',
  'Lạng Sơn',
  'Lào Cai',
  'Long An',
  'Nam Định',
  'Nghệ An',
  'Ninh Bình',
  'Ninh Thuận',
  'Phú Thọ',
  'Phú Yên',
  'Quảng Bình',
  'Quảng Nam',
  'Quảng Ngãi',
  'Quảng Ninh',
  'Quảng Trị',
  'Sóc Trăng',
  'Sơn La',
  'Tây Ninh',
  'Thái Bình',
  'Thái Nguyên',
  'Thanh Hóa',
  'Thừa Thiên Huế',
  'Tiền Giang',
  'Trà Vinh',
  'Tuyên Quang',
  'Vĩnh Long',
  'Vĩnh Phúc',
  'Yên Bái',
] as const;

// Validation Rules
export const VALIDATION_RULES = {
  PASSWORD_MIN_LENGTH: 6,
  PRODUCT_NAME_MAX_LENGTH: 100,
  PRODUCT_DESCRIPTION_MAX_LENGTH: 1000,
  MAX_IMAGES_PER_PRODUCT: 5,
  MAX_FILE_SIZE: 5 * 1024 * 1024, // 5MB
  SUPPORTED_IMAGE_TYPES: ['image/jpeg', 'image/png', 'image/webp'],
} as const;