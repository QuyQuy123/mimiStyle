'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import type { Product, User } from '@/types';

// Mock data - replace with real API call
const mockUser: User = {
  id: '1',
  email: 'seller@example.com',
  name: 'Mẹ Lan',
  phone: '0901234567',
  role: 'seller',
  avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
};

const mockProduct: Product = {
  id: '1',
  name: 'Xe Đẩy Em Bé Combi F2 Plus - Siêu Nhẹ Gấp Gọn',
  description: `Xe đẩy em bé Combi F2 Plus là sự lựa chọn hoàn hảo cho các gia đình hiện đại. 
  
Đặc điểm nổi bật:
• Siêu nhẹ chỉ 3.7kg, dễ dàng mang theo
• Gấp gọn một tay, tiện lợi khi di chuyển
• Khung xe chắc chắn, chịu tải đến 15kg
• Bánh xe 360° xoay mượt mà
• Phanh an toàn ở cả 4 bánh
• Tựa lưng điều chỉnh 3 tư thế
• Có mái che chống tia UV
• Khay đựng đồ tiện lợi

Sản phẩm đã qua sử dụng nhưng vẫn còn rất mới, được vệ sinh sạch sẽ và kiểm tra kỹ lưỡng trước khi giao hàng.`,
  images: [
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
    'https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=600',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600',
    'https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=600',
  ],
  price: 2500000,
  rentPrice: 50000,
  category: { id: 'gear', name: 'Đồ dùng', slug: 'do-dung' },
  condition: 'like_new',
  ageRange: ['0-36 tháng'],
  brand: 'Combi',
  color: 'Xanh Navy',
  isForRent: true,
  isForSale: true,
  stock: 1,
  sellerId: '1',
  seller: mockUser,
  status: 'active',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
};

export default function ProductDetailPage() {
  const params = useParams();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedType, setSelectedType] = useState<'buy' | 'rent'>('buy');
  const [quantity, setQuantity] = useState(1);
  const [rentDuration, setRentDuration] = useState(30);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' VNĐ';
  };

  const getConditionText = (condition: string) => {
    const conditions = {
      'new': 'Mới 100%',
      'like_new': 'Như mới',
      'good': 'Tốt',
      'fair': 'Khá'
    };
    return conditions[condition as keyof typeof conditions] || condition;
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
        <Link href="/" className="hover:text-blue-600">Trang chủ</Link>
        <span>/</span>
        <Link href="/shop" className="hover:text-blue-600">Cửa hàng</Link>
        <span>/</span>
        <Link href={`/shop?category=${mockProduct.category.id}`} className="hover:text-blue-600">
          {mockProduct.category.name}
        </Link>
        <span>/</span>
        <span className="text-gray-900">{mockProduct.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Product Images */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden">
            <div 
              className="w-full h-full bg-cover bg-center"
              style={{ backgroundImage: `url(${mockProduct.images[selectedImage]})` }}
            />
          </div>
          
          {/* Thumbnail Images */}
          <div className="grid grid-cols-4 gap-3">
            {mockProduct.images.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`aspect-square bg-gray-100 rounded-lg overflow-hidden border-2 transition-colors ${
                  selectedImage === index ? 'border-blue-500' : 'border-transparent hover:border-gray-300'
                }`}
              >
                <div 
                  className="w-full h-full bg-cover bg-center"
                  style={{ backgroundImage: `url(${image})` }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {mockProduct.name}
            </h1>
            
            <div className="flex items-center space-x-4 mb-4">
              <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                {getConditionText(mockProduct.condition)}
              </span>
              <span className="text-gray-600">Thương hiệu: {mockProduct.brand}</span>
              <span className="text-gray-600">Màu: {mockProduct.color}</span>
            </div>

            <div className="flex items-center space-x-4 mb-6">
              <span className="text-gray-600">Độ tuổi phù hợp:</span>
              {mockProduct.ageRange.map((age, index) => (
                <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  {age}
                </span>
              ))}
            </div>
          </div>

          {/* Price & Options */}
          <div className="bg-gray-50 rounded-2xl p-6">
            <div className="space-y-4">
              {/* Type Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Chọn hình thức:
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {mockProduct.isForSale && (
                    <button
                      onClick={() => setSelectedType('buy')}
                      className={`p-4 rounded-xl border-2 transition-colors ${
                        selectedType === 'buy'
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-2xl font-bold text-blue-600 mb-1">
                          {formatPrice(mockProduct.price)}
                        </div>
                        <div className="text-sm text-gray-600">Mua ngay</div>
                      </div>
                    </button>
                  )}
                  
                  {mockProduct.isForRent && mockProduct.rentPrice && (
                    <button
                      onClick={() => setSelectedType('rent')}
                      className={`p-4 rounded-xl border-2 transition-colors ${
                        selectedType === 'rent'
                          ? 'border-pink-500 bg-pink-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="text-center">
                        <div className="text-2xl font-bold text-pink-600 mb-1">
                          {formatPrice(mockProduct.rentPrice)}
                        </div>
                        <div className="text-sm text-gray-600">/ tháng</div>
                      </div>
                    </button>
                  )}
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Số lượng:
                </label>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                  >
                    -
                  </button>
                  <span className="w-12 text-center font-medium">{quantity}</span>
                  <button
                    onClick={() => setQuantity(Math.min(mockProduct.stock, quantity + 1))}
                    className="w-10 h-10 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                  >
                    +
                  </button>
                  <span className="text-sm text-gray-600">
                    (Còn {mockProduct.stock} sản phẩm)
                  </span>
                </div>
              </div>

              {/* Rent Duration */}
              {selectedType === 'rent' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Thời gian thuê:
                  </label>
                  <select
                    value={rentDuration}
                    onChange={(e) => setRentDuration(Number(e.target.value))}
                    className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:border-blue-500 focus:outline-none"
                  >
                    <option value={7}>1 tuần</option>
                    <option value={14}>2 tuần</option>
                    <option value={30}>1 tháng</option>
                    <option value={60}>2 tháng</option>
                    <option value={90}>3 tháng</option>
                  </select>
                </div>
              )}

              {/* Total Price */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-medium">Tổng cộng:</span>
                  <span className="text-2xl font-bold text-blue-600">
                    {selectedType === 'buy' 
                      ? formatPrice(mockProduct.price * quantity)
                      : formatPrice((mockProduct.rentPrice || 0) * quantity * Math.ceil(rentDuration / 30))
                    }
                  </span>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <button className="bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Thêm vào giỏ
                  </button>
                  <button className="bg-pink-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-pink-700 transition-colors">
                    {selectedType === 'buy' ? 'Mua ngay' : 'Thuê ngay'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Seller Info */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Thông tin người bán</h3>
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-purple-100 rounded-full flex items-center justify-center">
                <span className="text-xl">👩</span>
              </div>
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{mockProduct.seller.name}</h4>
                <p className="text-sm text-gray-600">Thành viên từ 2024</p>
              </div>
              <div className="flex space-x-2">
                <button className="bg-blue-100 text-blue-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-blue-200 transition-colors">
                  Nhắn tin
                </button>
                <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors">
                  Xem shop
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="mt-12">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Mô tả sản phẩm</h2>
          <div className="prose prose-gray max-w-none">
            <div className="whitespace-pre-line text-gray-700 leading-relaxed">
              {mockProduct.description}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Sản phẩm liên quan</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="bg-white rounded-2xl border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow">
              <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <span className="text-4xl">🍼</span>
              </div>
              <div className="p-4">
                <h3 className="font-medium text-gray-900 mb-2">Sản phẩm liên quan {item}</h3>
                <p className="text-lg font-bold text-blue-600 mb-2">
                  {formatPrice(1500000 + item * 100000)}
                </p>
                <button className="w-full bg-blue-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors">
                  Xem chi tiết
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}