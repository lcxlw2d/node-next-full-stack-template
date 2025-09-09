const features = [
  {
    title: 'Next.js 前端',
    description: '使用最新的 Next.js 14 和 React 18，支持 SSR 和静态生成',
    icon: '⚡',
  },
  {
    title: 'Node.js 后端',
    description: '基于 Express 和 TypeScript 的高性能 API 服务',
    icon: '🚀',
  },
  {
    title: '数据库集成',
    description: 'MongoDB 和 Mongoose 提供强大的数据管理能力',
    icon: '💾',
  },
  {
    title: '用户认证',
    description: 'JWT 和 bcrypt 提供安全的用户认证系统',
    icon: '🔐',
  },
  {
    title: 'TypeScript',
    description: '全栈 TypeScript 支持，提供类型安全和更好的开发体验',
    icon: '📝',
  },
  {
    title: '现代化 UI',
    description: 'Tailwind CSS 提供美观且响应式的用户界面',
    icon: '🎨',
  },
];

export function Features() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            强大的功能特性
          </h2>
          <p className="text-xl text-gray-600">
            为现代 Web 开发提供完整的解决方案
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="card text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
