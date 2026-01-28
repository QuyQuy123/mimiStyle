'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, Mail, Lock, Facebook, Instagram } from 'lucide-react';

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // TODO: Implement login logic
    console.log('Login:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-pink-50 to-purple-50">
      {/* Main Content */}
      <div className="flex min-h-screen">
        {/* Left Side - Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md space-y-8">
            {/* Brand Section */}
            <div className="text-center space-y-6">
              <h1 className="text-5xl font-display font-bold text-pink-400">
                MiMi
              </h1>
              <div className="space-y-2">
                <h2 className="text-2xl font-bold text-gray-800">
                  Khám phá những
                </h2>
                <h2 className="text-2xl font-bold text-gray-800">
                  Khoảnh khắc Hạnh phúc
                </h2>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                Đăng nhập để khám phá những món đồ thiết yếu cho bé 
                đáng yêu, an toàn và vui nhộn, được chế tác bằng tình yêu.
              </p>
            </div>

            {/* Login Form */}
            <div className="space-y-6">
              <div className="text-center">
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  Chào mừng trở lại, Bé yêu!
                </h3>
                <p className="text-gray-600 text-sm">
                  Đăng nhập để khám phá những món đồ thiết yếu cho bé 
                  an toàn và vui nhộn của chúng tôi.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-100 transition-colors"
                    required
                  />
                </div>

                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="Nhập mật khẩu của bạn"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:border-pink-400 focus:outline-none focus:ring-2 focus:ring-pink-100 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between">
                  <label className="flex items-center space-x-2 text-sm">
                    <input type="checkbox" className="rounded border-gray-300 text-pink-400 focus:ring-pink-400" />
                    <span className="text-gray-600">Remember me</span>
                  </label>
                  <Link 
                    href="/forgot-password" 
                    className="text-sm text-pink-400 hover:text-pink-500 hover:underline"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-pink-400 hover:bg-pink-500 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                </button>
              </form>

              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Chưa có tài khoản?{' '}
                  <Link 
                    href="/register" 
                    className="text-pink-400 hover:text-pink-500 font-medium hover:underline"
                  >
                    Đăng ký tại đây!
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="hidden lg:block lg:w-1/2 bg-gradient-to-br from-pink-200 to-purple-200 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center p-8">
            <div className="bg-white rounded-3xl p-8 shadow-xl max-w-md w-full">
              {/* Baby Illustration Placeholder */}
              <div className="text-center space-y-6">
                <div className="text-8xl">👶</div>
                <div className="flex justify-center space-x-4">
                  <div className="text-3xl">🧸</div>
                  <div className="text-3xl">🐥</div>
                  <div className="text-3xl">🦆</div>
                  <div className="text-3xl">🐥</div>
                </div>
                <div className="flex justify-center space-x-2">
                  <div className="w-8 h-8 bg-blue-200 rounded-full"></div>
                  <div className="w-6 h-6 bg-green-200 rounded-full"></div>
                  <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
                  <div className="w-6 h-6 bg-purple-200 rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-8 left-8 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center">
            <span className="text-2xl">🎀</span>
          </div>
          <div className="absolute top-8 right-8 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center">
            <span className="text-2xl">⭐</span>
          </div>
          <div className="absolute bottom-8 left-8 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center">
            <span className="text-2xl">🌈</span>
          </div>
          <div className="absolute bottom-8 right-8 w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center">
            <span className="text-2xl">💝</span>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-6 text-gray-600 text-sm">
        <div className="flex space-x-6">
          <Link href="/shop" className="hover:text-pink-400 transition-colors">Cửa hàng</Link>
          <Link href="/help" className="hover:text-pink-400 transition-colors">Hỗ trợ</Link>
          <Link href="/company" className="hover:text-pink-400 transition-colors">Công ty</Link>
        </div>
        <div className="flex space-x-4">
          <Facebook className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
          <Instagram className="w-5 h-5 text-gray-400 hover:text-pink-400 cursor-pointer transition-colors" />
        </div>
      </div>
    </div>
  );
}