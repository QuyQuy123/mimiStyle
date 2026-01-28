import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-white">
      {/* Testimonials Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-purple-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            MiMi Được Yêu Thương
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-center mb-4">
                <div className="text-blue-400 text-2xl">⭐</div>
              </div>
              <p className="text-gray-600 text-center mb-4 leading-relaxed">
                "MiMi đã giúp tôi tìm được chính nói hoàn hảo 
                với giá phải chăng. Dịch vụ thuê sản phẩm thật 
                tuyệt vời!"
              </p>
              <p className="text-center text-sm text-gray-500">
                - Nguyễn Thị Lan
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-center mb-4">
                <div className="text-blue-400 text-2xl">⭐</div>
              </div>
              <p className="text-gray-600 text-center mb-4 leading-relaxed">
                "Các sản phẩm ở MiMi luôn đảm bảo chất 
                lượng và an toàn cho bé. Tôi rất tin tương và 
                hài lòng."
              </p>
              <p className="text-center text-sm text-gray-500">
                - Trần Văn Hùng
              </p>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <div className="flex justify-center mb-4">
                <div className="text-blue-400 text-2xl">⭐</div>
              </div>
              <p className="text-gray-600 text-center mb-4 leading-relaxed">
                "Giao hàng nhanh chóng và nhân viên tư vấn 
                nhiệt tình. MiMi là lựa chọn số 1 của gia đình 
                tôi!"
              </p>
              <p className="text-center text-sm text-gray-500">
                - Lê Thị Mai
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-pink-50 to-purple-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">
            Sẵn Sàng Khám Phá Hàng Ngàn Sản Phẩm Tuyệt Vời?
          </h2>
          <Link href="/shop">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Bắt Đầu Mua Sắm
            </button>
          </Link>
        </div>
      </section>

      {/* Footer Links */}
      <div className="bg-white py-8 border-t border-gray-200">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Left Links */}
            <div className="flex space-x-8 mb-4 md:mb-0">
              <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Về MiMi
              </Link>
              <Link href="/help" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Hỗ Trợ
              </Link>
              <Link href="/policy" className="text-gray-600 hover:text-blue-600 transition-colors text-sm">
                Chính Sách
              </Link>
            </div>

            {/* Social Icons */}
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                📘
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                🐦
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                📷
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-600 transition-colors">
                💼
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}