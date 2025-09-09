# 🚀 快速开始指南

本指南将帮助你在 5 分钟内启动这个全栈应用。

## 前置要求

- Node.js 18+ 
- npm 或 yarn
- Docker（可选，用于数据库）

## 步骤 1: 克隆项目

```bash
git clone <your-repo-url>
cd full-stack
```

## 步骤 2: 自动安装

```bash
npm run setup
```

这个命令会：
- 安装所有依赖
- 创建环境变量文件
- 设置开发环境

## 步骤 3: 启动数据库

### 选项 A: 使用 Docker（推荐）

```bash
docker-compose up -d mongodb
```

### 选项 B: 本地 MongoDB

确保 MongoDB 在本地运行，默认端口 27017。

## 步骤 4: 启动应用

```bash
npm run dev
```

## 步骤 5: 访问应用

- **前端**: http://localhost:3000
- **后端 API**: http://localhost:5000
- **健康检查**: http://localhost:5000/health

## 步骤 6: 测试功能

1. 访问 http://localhost:3000
2. 点击"注册"创建新账户
3. 登录后访问仪表板
4. 测试用户管理功能

## 默认管理员账户

如果使用 Docker，会自动创建一个管理员账户：
- 邮箱: admin@example.com
- 密码: admin123

## 常见问题

### 端口被占用
```bash
# 修改端口
# 前端: 编辑 frontend/package.json
# 后端: 编辑 backend/.env
```

### MongoDB 连接失败
```bash
# 检查 MongoDB 是否运行
docker ps | grep mongo

# 重启 MongoDB
docker-compose restart mongodb
```

### 依赖安装失败
```bash
# 清理并重新安装
npm run clean
npm run install:all
```

## 下一步

- 查看 [README.md](README.md) 了解详细文档
- 探索 `shared/types/` 了解类型定义
- 查看 `backend/src/` 了解 API 结构
- 查看 `frontend/src/` 了解前端组件

## 需要帮助？

- 查看项目文档
- 检查控制台错误信息
- 确保所有服务都在运行
