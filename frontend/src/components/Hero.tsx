import Link from 'next/link';

export function Hero() {
  return (
    <section className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            现代化的全栈开发框架
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-100">
            基于 Next.js 和 Node.js 构建，提供完整的开发体验和最佳实践
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register" className="btn bg-white text-primary-600 hover:bg-gray-100">
              开始使用
            </Link>
            <Link href="/about" className="btn border-2 border-white text-white hover:bg-white hover:text-primary-600">
              了解更多
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
