# MiMi Frontend - Marketplace Đồ Cho Mẹ và Bé

Ứng dụng marketplace chuyên về đồ dùng cho mẹ và bé, hỗ trợ mua bán và cho thuê các sản phẩm second-hand và mới.

## 🚀 Tính Năng Chính

### 👥 Người Dùng
- **Đăng ký/Đăng nhập** với thông tin cá nhân
- **Profile cá nhân** (họ tên, ngày sinh, địa chỉ, tuổi bé)
- **Multi-role**: Buyer, Seller, Admin

### 🛒 Mua Sắm (Buyer)
- **Trang chủ** với sản phẩm nổi bật
- **Cửa hàng** với filter và tìm kiếm
- **Chi tiết sản phẩm** với gallery ảnh
- **Giỏ hàng** và **thanh toán**
- **Theo dõi đơn hàng**

### 💼 Bán Hàng (Seller)
- **Dashboard** quản lý doanh thu
- **Quản lý sản phẩm** (thêm/sửa/xóa)
- **Quản lý đơn hàng**
- **Thống kê bán hàng**

### 👥 Cộng Đồng (Social)
- **Feed** chia sẻ kinh nghiệm
- **Like, Comment** trên bài viết
- **Review sản phẩm**

## 🛠 Công Nghệ Sử Dụng

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand + TanStack Query
- **Form**: React Hook Form + Zod
- **Animation**: Framer Motion
- **Icons**: Lucide React

## 📁 Cấu Trúc Thư Mục

```
src/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Auth routes (login, register)
│   ├── (buyer)/           # Buyer routes (shop, cart, checkout)
│   ├── (seller)/          # Seller routes (dashboard, products)
│   ├── (social)/          # Social routes (feed)
│   └── api/               # API routes
├── components/
│   ├── ui/               # Reusable UI components
│   ├── forms/            # Form components
│   ├── product/          # Product-related components
│   ├── layout/           # Layout components
│   ├── auth/             # Auth components
│   ├── seller/           # Seller components
│   └── social/           # Social components
├── lib/                  # Utilities, API client
├── hooks/                # Custom React hooks
├── store/                # State management
├── types/                # TypeScript types
├── constants/            # App constants
└── utils/                # Helper functions
```

## 🚀 Bắt Đầu

### Yêu Cầu Hệ Thống
- Node.js 18+
- npm hoặc yarn

### Cài Đặt

1. **Clone repository**
```bash
git clone <repository-url>
cd mimi-frontend
```

2. **Cài đặt dependencies**
```bash
npm install
```

3. **Cấu hình environment**
```bash
cp .env.example .env.local
# Chỉnh sửa .env.local với thông tin của bạn
```

4. **Chạy development server**
```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) để xem ứng dụng.

### 🎯 Trang Đã Hoàn Thành

- ✅ **Homepage** (`/`) - Trang chủ với hero section, categories, featured products
- ✅ **Login** (`/login`) - Đăng nhập với social login options
- ✅ **Register** (`/register`) - Đăng ký 2 bước với thông tin cá nhân
- ✅ **Shop** (`/shop`) - Danh sách sản phẩm với filter và search
- 🚧 **Product Detail** - Đang phát triển
- 🚧 **Cart & Checkout** - Đang phát triển
- 🚧 **Seller Dashboard** - Đang phát triển

## 📦 Scripts

- `npm run dev` - Chạy development server
- `npm run build` - Build production
- `npm run start` - Chạy production server
- `npm run lint` - Kiểm tra linting
- `npm run type-check` - Kiểm tra TypeScript

## 🐳 Deploy với Docker

### Development
```bash
docker-compose up -d
```

### Production
```bash
# Build image
docker build -t mimi-frontend .

# Run container
docker run -p 3000:3000 mimi-frontend
```

## 🌐 Deploy Options

### Vercel (Recommended)
1. Push code lên GitHub
2. Connect repository với Vercel
3. Deploy tự động

### Netlify
1. Build project: `npm run build`
2. Deploy folder `out/`

### VPS/Server
1. Build Docker image
2. Deploy với Docker Compose
3. Setup Nginx reverse proxy

## 🔧 Cấu Hình

### Environment Variables
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your-cloud-name
VNPAY_TMN_CODE=your-vnpay-code
MOMO_PARTNER_CODE=your-momo-code
```

### Tailwind Theme
Theme được tối ưu cho target audience mẹ bỉm với màu sắc pastel:
- Primary: Orange/Peach tones
- Secondary: Soft blue tones  
- Accent: Pink tones

## 🔗 API Integration

API client được cấu hình sẵn trong `src/lib/api.ts`:
- Automatic token management
- Request/Response interceptors
- Error handling
- Mock data support for development

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly UI cho mobile users

## 🔒 Security

- HTTPS enforced in production
- XSS protection headers
- Input validation với Zod
- Secure authentication flow

## 🚀 Performance

- Image optimization với Next.js Image
- Code splitting tự động
- Bundle optimization
- Lazy loading components

## 📈 Monitoring

- Built-in analytics support
- Error tracking ready
- Performance monitoring

## 🤝 Contributing

1. Fork repository
2. Tạo feature branch
3. Commit changes
4. Push và tạo Pull Request

## 📄 License

Private project - All rights reserved

## 📞 Support

Liên hệ team development để được hỗ trợ.