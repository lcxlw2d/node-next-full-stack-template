'use client';

import Link from 'next/link';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-primary-600">
              FullStack App
            </Link>
          </div>

          <nav className="hidden md:flex space-x-8">
            <Link href="/" className="text-gray-700 hover:text-primary-600 transition-colors">
              首页
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-primary-600 transition-colors">
              关于
            </Link>
            <Link href="/dashboard" className="text-gray-700 hover:text-primary-600 transition-colors">
              仪表板
            </Link>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            <Link href="/login" className="text-gray-700 hover:text-primary-600 transition-colors">
              登录
            </Link>
            <Link href="/register" className="btn btn-primary">
              注册
            </Link>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-primary-600 transition-colors"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link href="/" className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors">
                首页
              </Link>
              <Link href="/about" className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors">
                关于
              </Link>
              <Link href="/dashboard" className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors">
                仪表板
              </Link>
              <Link href="/login" className="block px-3 py-2 text-gray-700 hover:text-primary-600 transition-colors">
                登录
              </Link>
              <Link href="/register" className="block px-3 py-2 text-primary-600 hover:text-primary-700 transition-colors">
                注册
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
