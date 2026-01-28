'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, User, Mail, Lock } from 'lucide-react';

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('Mật khẩu không khớp!');
      return;
    }
    
    setIsLoading(true);
    console.log('Register:', formData);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to next step or dashboard
    }, 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-blue-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-8 items-center">
        {/* Left Side - Form */}
        <div className="bg-white rounded-3xl p-8 shadow-xl max-w-md mx-auto w-full">
          <div className="text-center space-y-6">
            {/* Icon */}
            <div className="flex justify-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-3xl">😊</span>
              </div>
            </div>

            {/* Title */}
            <div className="space-y-2">
              <h1 className="text-2xl font-bold text-gray-800">
                Tham gia gia đình MiMi!
              </h1>
              <p className="text-gray-600 text-sm leading-relaxed">
                Khám phá niềm vui làm cha mẹ cùng MiMi. Tạo tài 
                khoản để bắt đầu mua sắm!
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-left text-sm font-medium text-gray-700 mb-1">
                  Tên đăng nhập
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    name="name"
                    placeholder="Tên đăng nhập"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-left text-sm font-medium text-gray-700 mb-1">
                  Gmail
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="hello@mimishop.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-colors"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-left text-sm font-medium text-gray-700 mb-1">
                  Mật khẩu
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    placeholder="••••••••"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-colors"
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
              </div>

              <div>
                <label className="block text-left text-sm font-medium text-gray-700 mb-1">
                  Xác nhận mật khẩu
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    placeholder="••••••••"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    className="w-full pl-10 pr-10 py-3 border border-gray-200 rounded-lg focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-100 transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-4 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6"
              >
                {isLoading ? 'Đang xử lý...' : 'Tiếp tục'}
              </button>
            </form>

            <div className="text-center">
              <p className="text-sm text-gray-600">
                Đã có tài khoản?{' '}
                <Link 
                  href="/login" 
                  className="text-blue-500 hover:text-blue-600 font-medium hover:underline"
                >
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Illustration */}
        <div className="hidden lg:block">
          <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-3xl p-8 relative overflow-hidden min-h-[600px] flex items-center justify-center">
            {/* Baby Illustration */}
            <div className="text-center space-y-6 relative z-10">
              <div className="text-9xl">👶</div>
              <div className="flex justify-center space-x-4">
                <div className="text-4xl">🧸</div>
                <div className="text-4xl">🐷</div>
                <div className="text-4xl">🐥</div>
              </div>
              <div className="flex justify-center space-x-2">
                <div className="w-8 h-8 bg-pink-200 rounded-full"></div>
                <div className="w-6 h-6 bg-green-200 rounded-full"></div>
                <div className="w-10 h-10 bg-blue-200 rounded-full"></div>
                <div className="w-6 h-6 bg-purple-200 rounded-full"></div>
                <div className="w-4 h-4 bg-yellow-200 rounded-full"></div>
              </div>
            </div>
            
            {/* Decorative Elements */}
            <div className="absolute top-6 left-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <span className="text-xl">🎀</span>
            </div>
            <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <span className="text-xl">⭐</span>
            </div>
            <div className="absolute bottom-6 left-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <span className="text-xl">🌈</span>
            </div>
            <div className="absolute bottom-6 right-6 w-12 h-12 bg-white rounded-2xl shadow-lg flex items-center justify-center">
              <span className="text-xl">💝</span>
            </div>
            
            {/* Background shapes */}
            <div className="absolute top-20 left-10 w-16 h-16 bg-pink-200 rounded-2xl opacity-50"></div>
            <div className="absolute top-40 right-10 w-12 h-12 bg-green-200 rounded-full opacity-50"></div>
            <div className="absolute bottom-32 left-16 w-20 h-20 bg-blue-200 rounded-3xl opacity-50"></div>
            <div className="absolute bottom-20 right-20 w-14 h-14 bg-purple-200 rounded-2xl opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}