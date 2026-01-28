'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-gradient-to-r from-blue-500 to-blue-600 shadow-lg">
      <div className="container mx-auto px-4">
        {/* Main Header */}
        <div className="flex h-14 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3">
            <div className="flex h-8 w-8 items-center justify-center text-white text-xl font-bold">
              ✱
            </div>
            <span className="text-white font-semibold text-lg">MiMi Style - Trang Chủ</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-white hover:text-blue-100 transition-colors text-sm font-medium">
              Trang Chủ
            </Link>
            <Link href="/about" className="text-white hover:text-blue-100 transition-colors text-sm font-medium">
              Giới Thiệu
            </Link>
            <Link href="/contact" className="text-white hover:text-blue-100 transition-colors text-sm font-medium">
              Liên Hệ
            </Link>
          </nav>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            <Link href="/login" className="text-white hover:text-blue-100 transition-colors text-sm font-medium px-4 py-2">
              Đăng Nhập
            </Link>
            <Link href="/register" className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
              Đăng Ký
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-blue-600 border-t border-blue-400">
          <div className="container mx-auto px-4 py-4">
            <nav className="flex flex-col space-y-3">
              <Link 
                href="/" 
                onClick={() => setIsMenuOpen(false)} 
                className="text-white hover:text-blue-100 transition-colors text-sm font-medium py-2"
              >
                Trang Chủ
              </Link>
              <Link 
                href="/about" 
                onClick={() => setIsMenuOpen(false)} 
                className="text-white hover:text-blue-100 transition-colors text-sm font-medium py-2"
              >
                Giới Thiệu
              </Link>
              <Link 
                href="/contact" 
                onClick={() => setIsMenuOpen(false)} 
                className="text-white hover:text-blue-100 transition-colors text-sm font-medium py-2"
              >
                Liên Hệ
              </Link>
              
              <div className="flex flex-col space-y-2 pt-3 border-t border-blue-400">
                <Link 
                  href="/login" 
                  onClick={() => setIsMenuOpen(false)} 
                  className="text-white hover:text-blue-100 transition-colors text-sm font-medium py-2"
                >
                  Đăng Nhập
                </Link>
                <Link 
                  href="/register" 
                  onClick={() => setIsMenuOpen(false)} 
                  className="bg-blue-700 hover:bg-blue-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors text-center"
                >
                  Đăng Ký
                </Link>
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}