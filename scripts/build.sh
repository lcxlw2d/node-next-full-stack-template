#!/bin/bash

# Production build script

echo "🏗️  Building Full-Stack Application for Production..."

# Build backend
echo "📦 Building backend..."
cd backend
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Backend build failed"
    exit 1
fi
cd ..

# Build frontend
echo "📦 Building frontend..."
cd frontend
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Frontend build failed"
    exit 1
fi
cd ..

echo "✅ Build completed successfully!"
echo ""
echo "🚀 To start the production servers:"
echo "   npm run start"
echo ""
echo "🐳 Or use Docker:"
echo "   docker-compose up -d"
