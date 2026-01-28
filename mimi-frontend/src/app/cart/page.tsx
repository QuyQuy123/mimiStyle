'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { Product, User } from '@/types';

// Mock data
const mockUser: User = {
  id: '1',
  email: 'seller@example.com',
  name: 'Mẹ Lan',
  role: 'seller',
  createdAt: '2024-01-01',
  updatedAt: '2024-01-01',
};

const mockCartItems = [
  {
    id: '1',
    product: {
      id: '1',
      name: 'Xe Đẩy Em Bé Combi F2 Plus',
      price: 2500000,
      rentPrice: 50000,
      images: ['https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=300'],
      category: { id: 'gear', name: 'Đồ dùng', slug: 'do-dung' },
      condition: 'like_new' as const,
      ageRange: ['0-36 tháng'],
      brand: 'Combi',
      isForRent: true,
      isForSale: true,
      stock: 1,
      sellerId: '1',
      seller: mockUser,
      status: 'active' as const,
      description: 'Xe đẩy siêu nhẹ',
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    },
    quantity: 1,
    type: 'buy' as const,
  },
  {
    id: '2',
    product: {
      id: '2',
      name: 'Ghế Ăn Dặm Chicco Polly',
      price: 1800000,
      rentPrice: 80000,
      images: ['https://images.unsplash.com/photo-1586015555751-63bb77f4322a?w=300'],
      category: { id: 'feeding', name: 'Đồ ăn dặm', slug: 'do-an-dam' },
      condition: 'like_new' as const,
      ageRange: ['6-36 tháng'],
      brand: 'Chicco',
      isForRent: true,
      isForSale: true,
      stock: 1,
      sellerId: '1',
      seller: mockUser,
      status: 'active' as const,
      description: 'Ghế ăn dặm cao cấp',
      createdAt: '2024-01-01',
      updatedAt: '2024-01-01',
    },
    quantity: 1,
    type: 'rent' as const,
    rentDuration: 30,
  },
];

export default function CartPage() {
  const [cartItems, setCartItems] = useState(mockCartItems);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' VNĐ';
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (itemId: string) => {
    setCartItems(items => items.filter(item => item.id !== itemId));
  };

  const calculateItemTotal = (item: typeof mockCartItems[0]) => {
    if (item.type === 'buy') {
      return item.product.price * item.quantity;
    } else {
      const monthlyPrice = item.product.rentPrice || 0;
      const months = Math.ceil((item.rentDuration || 30) / 30);
      return monthlyPrice * item.quantity * months;
    }
  };

  const totalAmount = cartItems.reduce((sum, item) => sum + calculateItemTotal(item), 0);

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-6xl mb-6">🛒</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Giỏ hàng trống
          </h1>
          <p className="text-gray-600 mb-8">
            Bạn chưa có sản phẩm nào trong giỏ hàng. Hãy khám phá các sản phẩm tuyệt vời của chúng tôi!
          </p>
          <Link href="/shop">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Tiếp tục mua sắm
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Giỏ hàng của bạn</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl border border-gray-200 p-6">
              <div className="flex gap-4">
                {/* Product Image */}
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-2xl">🍼</span>
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">
                        <Link href={`/product/${item.product.id}`} className="hover:text-blue-600">
                          {item.product.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-gray-600">
                        {item.type === 'buy' ? 'Mua' : 'Thuê'} • {item.product.brand}
                      </p>
                      {item.type === 'rent' && (
                        <p className="text-sm text-pink-600">
                          Thời gian thuê: {Math.ceil((item.rentDuration || 30) / 30)} tháng
                        </p>
                      )}
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="flex items-center justify-between">
                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                      >
                        +
                      </button>
                    </div>

                    {/* Price */}
                    <div className="text-right">
                      <p className="text-lg font-bold text-blue-600">
                        {formatPrice(calculateItemTotal(item))}
                      </p>
                      {item.type === 'buy' ? (
                        <p className="text-sm text-gray-500">
                          {formatPrice(item.product.price)} x {item.quantity}
                        </p>
                      ) : (
                        <p className="text-sm text-gray-500">
                          {formatPrice(item.product.rentPrice || 0)}/tháng x {item.quantity} x {Math.ceil((item.rentDuration || 30) / 30)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-200 p-6 sticky top-8">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Tóm tắt đơn hàng</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Tạm tính:</span>
                <span className="font-medium">{formatPrice(totalAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Phí vận chuyển:</span>
                <span className="font-medium">Miễn phí</span>
              </div>
              <div className="border-t pt-4">
                <div className="flex justify-between">
                  <span className="text-lg font-semibold">Tổng cộng:</span>
                  <span className="text-xl font-bold text-blue-600">
                    {formatPrice(totalAmount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Tiến hành thanh toán
              </button>
              <Link href="/shop">
                <button className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                  Tiếp tục mua sắm
                </button>
              </Link>
            </div>

            {/* Payment Methods */}
            <div className="mt-6 pt-6 border-t">
              <h3 className="text-sm font-medium text-gray-900 mb-3">Phương thức thanh toán</h3>
              <div className="grid grid-cols-2 gap-2">
                <div className="flex items-center justify-center p-2 border border-gray-200 rounded-lg">
                  <span className="text-sm">💰 COD</span>
                </div>
                <div className="flex items-center justify-center p-2 border border-gray-200 rounded-lg">
                  <span className="text-sm">📱 MoMo</span>
                </div>
                <div className="flex items-center justify-center p-2 border border-gray-200 rounded-lg">
                  <span className="text-sm">💳 VNPay</span>
                </div>
                <div className="flex items-center justify-center p-2 border border-gray-200 rounded-lg">
                  <span className="text-sm">🏦 ZaloPay</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}