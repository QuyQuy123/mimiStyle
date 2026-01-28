export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">
          Giới Thiệu Về MiMi
        </h1>
        
        <div className="prose prose-lg mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 mb-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Chào mừng đến với MiMi - Marketplace đồ cho mẹ và bé
            </h2>
            <p className="text-gray-600 leading-relaxed">
              MiMi là nền tảng mua bán và cho thuê đồ dùng cho mẹ và bé hàng đầu tại Việt Nam. 
              Chúng tôi hiểu rằng việc nuôi dạy con là hành trình đầy thử thách và chi phí, 
              vì vậy MiMi ra đời để giúp các gia đình tiết kiệm chi phí mà vẫn đảm bảo chất lượng 
              tốt nhất cho bé yêu.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-blue-600 mb-3">Tầm Nhìn</h3>
              <p className="text-gray-600">
                Trở thành nền tảng tin cậy nhất cho cộng đồng các bà mẹ Việt Nam 
                trong việc mua sắm đồ dùng cho bé với giá cả hợp lý và chất lượng đảm bảo.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-semibold text-pink-600 mb-3">Sứ Mệnh</h3>
              <p className="text-gray-600">
                Kết nối các gia đình, chia sẻ tài nguyên và tạo ra một cộng đồng 
                hỗ trợ lẫn nhau trong hành trình nuôi dạy con.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">
              Tại Sao Chọn MiMi?
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl mb-3">🛡️</div>
                <h4 className="font-semibold text-gray-900 mb-2">An Toàn & Tin Cậy</h4>
                <p className="text-sm text-gray-600">
                  Tất cả sản phẩm được kiểm tra kỹ lưỡng trước khi đăng bán
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-3">💰</div>
                <h4 className="font-semibold text-gray-900 mb-2">Tiết Kiệm Chi Phí</h4>
                <p className="text-sm text-gray-600">
                  Mua và thuê với giá hợp lý, phù hợp với mọi gia đình
                </p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl mb-3">🤝</div>
                <h4 className="font-semibold text-gray-900 mb-2">Cộng Đồng Hỗ Trợ</h4>
                <p className="text-sm text-gray-600">
                  Kết nối với hàng nghìn mẹ bỉm sữa trên khắp Việt Nam
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}