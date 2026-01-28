export default function ProductDetailPage({ params }: { params: { id: string } }) {
  return (
    <div className="container py-8">
      <div className="text-center py-20">
        <div className="text-6xl mb-4">🛍️</div>
        <h1 className="text-3xl font-display font-bold text-neutral-900 mb-4">
          Chi Tiết Sản Phẩm
        </h1>
        <p className="text-neutral-600 mb-4">
          Trang chi tiết sản phẩm ID: {params.id}
        </p>
        <p className="text-neutral-500 mb-8">
          Tính năng đang được phát triển. Sẽ sớm ra mắt!
        </p>
        <div className="space-y-4">
          <div className="text-4xl">📸</div>
          <p className="text-sm text-neutral-500">
            Gallery ảnh, mô tả chi tiết, đánh giá
          </p>
        </div>
      </div>
    </div>
  );
}