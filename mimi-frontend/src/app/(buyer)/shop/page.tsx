'use client';

import { useState } from 'react';
import { Filter, Grid, List, Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { ProductCard } from '@/components/product/product-card';
import { PRODUCT_CATEGORIES, PRODUCT_CONDITIONS } from '@/constants';
import type { Product, User } from '@/types';

// Mock data - same as homepage
const mockUser: User = {
  id: '1',
  email: 'seller@example.com',
  name: 'Mẹ Lan',
  role: 'seller',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
};

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Xe đẩy em bé Combi F2 Plus',
    description: 'Xe đẩy nhẹ, gấp gọn, phù hợp từ 0-36 tháng',
    images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400'],
    price: 2500000,
    rentPrice: 50000,
    category: { id: 'gear', name: 'Đồ dùng', slug: 'do-dung' },
    condition: 'like_new',
    ageRange: ['0-36 tháng'],
    brand: 'Combi',
    isForRent: true,
    isForSale: true,
    stock: 1,
    sellerId: '1',
    seller: mockUser,
    status: 'active',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '2',
    name: 'Bộ quần áo cotton cho bé 6-12 tháng',
    description: 'Bộ 5 cái quần áo cotton mềm mại, an toàn cho da bé',
    images: ['https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400'],
    price: 350000,
    category: { id: 'clothing', name: 'Quần áo', slug: 'quan-ao' },
    condition: 'good',
    ageRange: ['6-12 tháng'],
    brand: 'Carter\'s',
    size: '6-12M',
    isForRent: false,
    isForSale: true,
    stock: 3,
    sellerId: '1',
    seller: mockUser,
    status: 'active',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '3',
    name: 'Đồ chơi xếp hình gỗ thông minh',
    description: 'Bộ đồ chơi giáo dục phát triển trí tuệ cho bé 2-5 tuổi',
    images: ['https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400'],
    price: 180000,
    rentPrice: 20000,
    category: { id: 'toys', name: 'Đồ chơi', slug: 'do-choi' },
    condition: 'new',
    ageRange: ['2-5 tuổi'],
    brand: 'Woody',
    isForRent: true,
    isForSale: true,
    stock: 2,
    sellerId: '1',
    seller: mockUser,
    status: 'active',
    certificate: 'cert-url',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '4',
    name: 'Ghế ăn dặm Chicco Polly',
    description: 'Ghế ăn dặm cao cấp, điều chỉnh độ cao, có bánh xe',
    images: ['https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=400'],
    price: 1800000,
    rentPrice: 80000,
    category: { id: 'feeding', name: 'Đồ ăn dặm', slug: 'do-an-dam' },
    condition: 'like_new',
    ageRange: ['6-36 tháng'],
    brand: 'Chicco',
    isForRent: true,
    isForSale: true,
    stock: 1,
    sellerId: '1',
    seller: mockUser,
    status: 'active',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  // Add more products for better demo
  {
    id: '5',
    name: 'Bình sữa Pigeon PPSU 240ml',
    description: 'Bình sữa chống đầy hơi, núm ti mềm mại như mẹ',
    images: ['https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400'],
    price: 280000,
    category: { id: 'feeding', name: 'Đồ ăn dặm', slug: 'do-an-dam' },
    condition: 'new',
    ageRange: ['0-12 tháng'],
    brand: 'Pigeon',
    isForRent: false,
    isForSale: true,
    stock: 5,
    sellerId: '1',
    seller: mockUser,
    status: 'active',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
  {
    id: '6',
    name: 'Áo khoác mùa đông cho bé',
    description: 'Áo khoác ấm áp, chống gió, phù hợp mùa đông',
    images: ['https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400'],
    price: 450000,
    category: { id: 'clothing', name: 'Quần áo', slug: 'quan-ao' },
    condition: 'like_new',
    ageRange: ['1-3 tuổi'],
    brand: 'Uniqlo',
    size: '90-110cm',
    isForRent: false,
    isForSale: true,
    stock: 2,
    sellerId: '1',
    seller: mockUser,
    status: 'active',
    createdAt: '2024-01-01',
    updatedAt: '2024-01-01',
  },
];

export default function ShopPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedCondition, setSelectedCondition] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [sortBy, setSortBy] = useState('newest');

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = !selectedCategory || product.category.id === selectedCategory;
    const matchesCondition = !selectedCondition || product.condition === selectedCondition;
    
    return matchesSearch && matchesCategory && matchesCondition;
  });

  return (
    <div className="container py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-display font-bold text-neutral-900 mb-2">
          Cửa hàng
        </h1>
        <p className="text-neutral-600">
          Khám phá hàng nghìn sản phẩm chất lượng cho mẹ và bé
        </p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar Filters - Desktop */}
        <div className="hidden lg:block">
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold text-neutral-900 mb-4">Bộ lọc</h3>
              
              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Tìm kiếm
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                  <Input
                    type="search"
                    placeholder="Tìm sản phẩm..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              {/* Categories */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Danh mục
                </label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value=""
                      checked={selectedCategory === ''}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-4 h-4 text-primary-600"
                    />
                    <span className="text-sm">Tất cả</span>
                  </label>
                  {PRODUCT_CATEGORIES.map((category) => (
                    <label key={category.id} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={category.id}
                        checked={selectedCategory === category.id}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="w-4 h-4 text-primary-600"
                      />
                      <span className="text-sm">{category.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Conditions */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-neutral-700 mb-2">
                  Tình trạng
                </label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="radio"
                      name="condition"
                      value=""
                      checked={selectedCondition === ''}
                      onChange={(e) => setSelectedCondition(e.target.value)}
                      className="w-4 h-4 text-primary-600"
                    />
                    <span className="text-sm">Tất cả</span>
                  </label>
                  {PRODUCT_CONDITIONS.map((condition) => (
                    <label key={condition.value} className="flex items-center space-x-2 cursor-pointer">
                      <input
                        type="radio"
                        name="condition"
                        value={condition.value}
                        checked={selectedCondition === condition.value}
                        onChange={(e) => setSelectedCondition(e.target.value)}
                        className="w-4 h-4 text-primary-600"
                      />
                      <span className="text-sm">{condition.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:hidden"
              >
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Bộ lọc
              </Button>
              
              <p className="text-sm text-neutral-600">
                Hiển thị {filteredProducts.length} sản phẩm
              </p>
            </div>

            <div className="flex items-center space-x-2">
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border border-neutral-200 rounded-lg px-3 py-2 focus:border-primary-500 focus:outline-none"
              >
                <option value="newest">Mới nhất</option>
                <option value="price_low">Giá thấp đến cao</option>
                <option value="price_high">Giá cao đến thấp</option>
                <option value="popular">Phổ biến</option>
              </select>

              {/* View Mode */}
              <div className="flex border border-neutral-200 rounded-lg">
                <Button
                  variant={viewMode === 'grid' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid')}
                  className="rounded-r-none"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === 'list' ? 'primary' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('list')}
                  className="rounded-l-none"
                >
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Mobile Filters */}
          {showFilters && (
            <Card className="lg:hidden mb-6">
              <CardContent className="p-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Danh mục
                    </label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value)}
                      className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2"
                    >
                      <option value="">Tất cả</option>
                      {PRODUCT_CATEGORIES.map((category) => (
                        <option key={category.id} value={category.id}>
                          {category.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">
                      Tình trạng
                    </label>
                    <select
                      value={selectedCondition}
                      onChange={(e) => setSelectedCondition(e.target.value)}
                      className="w-full text-sm border border-neutral-200 rounded-lg px-3 py-2"
                    >
                      <option value="">Tất cả</option>
                      {PRODUCT_CONDITIONS.map((condition) => (
                        <option key={condition.value} value={condition.value}>
                          {condition.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className={
              viewMode === 'grid' 
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }>
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product}
                  className={viewMode === 'list' ? 'flex-row' : ''}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Không tìm thấy sản phẩm
              </h3>
              <p className="text-neutral-600 mb-4">
                Thử thay đổi bộ lọc hoặc từ khóa tìm kiếm
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                  setSelectedCondition('');
                }}
              >
                Xóa bộ lọc
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}