# Full-Stack Next.js & Node.js Framework

一个现代化的全栈开发框架，基于 Next.js 和 Node.js，提供完整的开发环境和最佳实践。

## 🚀 特性

- **前端**: Next.js 14 + TypeScript + Tailwind CSS
- **后端**: Node.js + Express + TypeScript
- **数据库**: MongoDB + Mongoose
- **认证**: JWT + bcrypt
- **开发工具**: ESLint + Prettier
- **部署**: Docker 支持
- **API**: RESTful API 设计
- **安全**: 密码加密、JWT 认证、CORS 配置

## 📁 项目结构

```
full-stack/
├── frontend/              # Next.js 前端应用
│   ├── src/
│   │   ├── app/          # App Router 页面
│   │   ├── components/   # React 组件
│   │   ├── lib/          # 工具函数和 API 客户端
│   │   └── types/        # TypeScript 类型定义
│   ├── public/           # 静态资源
│   └── package.json
├── backend/               # Node.js 后端 API
│   ├── src/
│   │   ├── controllers/  # 控制器
│   │   ├── models/       # 数据模型
│   │   ├── routes/       # 路由定义
│   │   ├── middleware/   # 中间件
│   │   └── config/       # 配置文件
│   └── package.json
├── shared/                # 共享类型和工具
│   ├── types/            # 共享类型定义
│   └── utils/            # 共享工具函数
├── scripts/               # 开发脚本
├── docker-compose.yml     # Docker 配置
└── README.md
```

## 🛠️ 快速开始

### 自动安装（推荐）

```bash
# 克隆项目后运行
npm run setup
```

### 手动安装

1. **安装依赖**
```bash
npm run install:all
```

2. **配置环境变量**
```bash
# 后端环境变量
cp backend/env.example backend/.env

# 前端环境变量
echo "NEXT_PUBLIC_API_URL=http://localhost:5000/api" > frontend/.env.local
```

3. **启动 MongoDB**
```bash
# 使用 Docker（推荐）
docker-compose up -d mongodb

# 或安装 MongoDB 本地版本
```

4. **启动开发服务器**
```bash
npm run dev
```

这将同时启动前端和后端开发服务器：
- 前端: http://localhost:3000
- 后端: http://localhost:5000

## 📚 技术栈

### 前端
- **Next.js 14** - React 框架
- **React 18** - UI 库
- **TypeScript** - 类型安全
- **Tailwind CSS** - 样式框架
- **Axios** - HTTP 客户端
- **React Query** - 数据获取

### 后端
- **Node.js** - 运行时
- **Express** - Web 框架
- **TypeScript** - 类型安全
- **MongoDB** - 数据库
- **Mongoose** - ODM
- **JWT** - 身份认证
- **bcrypt** - 密码加密

### 开发工具
- **ESLint** - 代码检查
- **Prettier** - 代码格式化
- **Docker** - 容器化
- **Concurrently** - 并发运行

## 🔧 开发指南

### 可用脚本

```bash
# 开发
npm run dev              # 启动开发服务器
npm run dev:frontend     # 仅启动前端
npm run dev:backend      # 仅启动后端
npm run dev:docker       # 使用 Docker 启动

# 构建
npm run build            # 构建生产版本
npm run build:script     # 使用脚本构建

# 启动
npm run start            # 启动生产服务器

# 代码质量
npm run lint             # 运行 ESLint
npm run type-check       # 类型检查

# 工具
npm run clean            # 清理依赖和构建文件
npm run install:all      # 安装所有依赖
```

### 添加新功能

1. **定义类型** - 在 `shared/types/` 中定义共享类型
2. **后端 API** - 在 `backend/src/` 中实现 API 端点
3. **前端 UI** - 在 `frontend/src/` 中实现用户界面

### 数据库操作

使用 Mongoose 模型在 `backend/src/models/` 中定义数据模型：

```typescript
// 示例：创建新模型
import mongoose from 'mongoose';

const schema = new mongoose.Schema({
  name: { type: String, required: true },
  // ... 其他字段
});

export const Model = mongoose.model('Model', schema);
```

### 认证系统

使用 JWT 进行用户认证：

```typescript
// 前端：发送请求时自动添加 token
const token = localStorage.getItem('token');
const response = await fetch('/api/users', {
  headers: {
    'Authorization': `Bearer ${token}`
  }
});
```

## 🔐 安全特性

- **密码加密**: 使用 bcrypt 加密存储密码
- **JWT 认证**: 安全的用户身份验证
- **CORS 配置**: 跨域请求安全控制
- **输入验证**: 使用 express-validator 验证输入
- **速率限制**: 防止 API 滥用
- **Helmet**: 设置安全 HTTP 头

## 📝 环境变量

### 后端 (.env)
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/fullstack-app
JWT_SECRET=your-super-secret-jwt-key-here
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:3000
```

### 前端 (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 🐳 Docker 部署

### 开发环境
```bash
# 启动所有服务
docker-compose up -d

# 仅启动数据库
docker-compose up -d mongodb
```

### 生产环境
```bash
# 构建并启动
docker-compose up -d --build

# 查看日志
docker-compose logs -f

# 停止服务
docker-compose down
```

## 📊 API 文档

### 认证端点

- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 用户登录
- `GET /api/auth/me` - 获取当前用户
- `POST /api/auth/logout` - 用户登出

### 用户端点

- `GET /api/users` - 获取用户列表（管理员）
- `GET /api/users/:id` - 获取用户详情（管理员）
- `PUT /api/users/:id` - 更新用户（管理员）
- `DELETE /api/users/:id` - 删除用户（管理员）
- `PUT /api/users/profile` - 更新个人资料

## 🚀 部署指南

### Vercel + MongoDB Atlas

1. 部署前端到 Vercel
2. 部署后端到 Railway/Heroku
3. 使用 MongoDB Atlas 作为数据库

### 自托管

1. 使用 Docker Compose 部署
2. 配置 Nginx 反向代理
3. 设置 SSL 证书

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情。

## 🙏 致谢

- [Next.js](https://nextjs.org/) - React 框架
- [Express](https://expressjs.com/) - Node.js 框架
- [MongoDB](https://www.mongodb.com/) - 数据库
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
