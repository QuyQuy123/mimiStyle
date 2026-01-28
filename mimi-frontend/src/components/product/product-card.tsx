'use client';

import Link from 'next/link';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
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
    <Link href={`/product/${product.id}`}>
      <div className={`group hover:shadow-lg transition-all duration-200 overflow-hidden bg-white rounded-2xl border border-gray-200 ${className || ''}`}>
        <div className="relative">
          <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden flex items-center justify-center">
            <div className="text-4xl">🍼</div>
            <button 
              className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
              }}
            >
              ❤️
            </button>
            
            {/* Condition Badge */}
            <div className="absolute top-3 left-3">
              <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs font-medium">
                {getConditionText(product.condition)}
              </span>
            </div>
          </div>
          
          <div className="p-4">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
              <span>{product.category.name}</span>
              {product.ageRange.length > 0 && (
                <span>{product.ageRange[0]}</span>
              )}
            </div>
            
            <h3 className="font-medium text-gray-900 mb-2 line-clamp-2 text-sm">
              {product.name}
            </h3>
            
            <p className="text-xs text-gray-500 mb-3">
              bởi {product.seller.name}
            </p>
            
            <div className="space-y-2">
              {product.isForSale && (
                <p className="text-lg font-bold text-blue-600">
                  {formatPrice(product.price)}
                </p>
              )}
              {product.isForRent && product.rentPrice && (
                <p className="text-sm text-pink-500">
                  {formatPrice(product.rentPrice)}/tháng
                </p>
              )}
            </div>
            
            <div className="mt-3 flex gap-2">
              {product.isForSale && (
                <button 
                  className="flex-1 bg-blue-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  Mua
                </button>
              )}
              {product.isForRent && (
                <button 
                  className="flex-1 bg-pink-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-pink-600 transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                  }}
                >
                  Thuê
                </button>
              )}
            </div>
            
            <div className="mt-2 flex items-center justify-between text-xs text-gray-500">
              {product.brand && <span>Thương hiệu: {product.brand}</span>}
              <span>Còn {product.stock}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}