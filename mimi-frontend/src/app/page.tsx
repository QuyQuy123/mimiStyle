'use client';

import Link from 'next/link';

export default function HomePage() {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN').format(price) + ' VNĐ';
  };

  const mockProducts = [
    {
      id: '1',
      name: 'Nôi Em Bé Gỗ Sồi Cao Cấp',
      price: 3500000,
      isForSale: true,
    },
    {
      id: '2',
      name: 'Xe Đẩy Trẻ Em Đa Năng Gấp Gọn',
      price: 200000,
      rentPrice: 50000,
      isForRent: true,
    },
    {
      id: '3',
      name: 'Ghế Ăn Dặm Gấp Gọn Tiện Lợi',
      price: 850000,
      isForSale: true,
    },
    {
      id: '4',
      name: 'Thảm Chơi Trẻ Em',
      price: 70000,
      rentPrice: 20000,
      isForRent: true,
      isForSale: true,
    },
  ];

  const ProductCard = ({ product }: { product: any }) => (
    <div className="group hover:shadow-lg transition-all duration-200 overflow-hidden bg-white rounded-2xl border border-gray-200">
      <div className="relative">
        <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 relative overflow-hidden flex items-center justify-center">
          <div className="text-4xl">🍼</div>
          <button className="absolute top-3 right-3 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md hover:bg-gray-50 transition-colors">
            ❤️
          </button>
        </div>
        <div className="p-4">
          <h3 className="font-medium text-gray-900 mb-2 text-sm">
            {product.name}
          </h3>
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
              <button className="flex-1 bg-blue-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-blue-600 transition-colors">
                Mua
              </button>
            )}
            {product.isForRent && (
              <button className="flex-1 bg-pink-500 text-white py-2 px-3 rounded-lg text-sm font-medium hover:bg-pink-600 transition-colors">
                Thuê
              </button>
            )}
          </div>
          <Link href={`/product/${product.id}`}>
            <button className="w-full mt-2 text-gray-600 text-sm py-2 hover:text-blue-600 transition-colors">
              Xem Chi Tiết
            </button>
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-purple-50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Chào Mừng đến MiMi:
                <br />
                <span className="text-blue-600">Chăm Sóc Toàn Diện</span>
                <br />
                Cho Bé Yêu!
              </h1>
              <p className="text-lg text-gray-600 leading-relaxed">
                Khám phá hàng ngàn sản phẩm chất lượng cho bé, từ máy tiệt trùng 
                bình sữa hiện đại đến máy hút sữa thông minh, đồ dùng thiết yếu và đồ 
                chơi sáng tạo. Mua sắm hoặc thuê, MiMi luôn có những lựa chọn hoàn 
                hảo cho gia đình bạn.
              </p>
              <Link href="/shop">
                <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                  Khám Phá Ngay
                </button>
              </Link>
            </div>
            <div className="relative">
              <div className="aspect-square bg-white rounded-3xl p-8 shadow-xl">
                <div className="w-full h-full bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center">
                  <div className="text-6xl">👶</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Tìm Kiếm Sản Phẩm MiMi
            </h2>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <div className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400">
                  🔍
                </div>
                <input
                  type="search"
                  placeholder="Tìm kiếm sản phẩm..."
                  className="w-full pl-12 pr-4 py-4 border border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-colors text-lg"
                />
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex justify-center gap-4">
              <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-medium">
                Tất cả
              </button>
              <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                Sản phẩm Bán
              </button>
              <button className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors">
                Sản phẩm Thuê
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Sản Phẩm Nổi Bật
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* New Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            Danh Mục Sản Phẩm Mới: Máy Tiệt Trùng & Hút Sữa
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockProducts.map((product) => (
              <ProductCard key={`new-${product.id}`} product={product} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}