#!/bin/bash

# Clean script to remove all dependencies and build artifacts

echo "🧹 Cleaning Full-Stack Application..."

# Remove node_modules
echo "🗑️  Removing node_modules..."
rm -rf node_modules
rm -rf frontend/node_modules
rm -rf backend/node_modules

# Remove build artifacts
echo "🗑️  Removing build artifacts..."
rm -rf frontend/.next
rm -rf frontend/out
rm -rf backend/dist

# Remove logs
echo "🗑️  Removing logs..."
rm -rf logs
rm -f *.log

# Remove Docker containers and volumes (optional)
read -p "🐳 Remove Docker containers and volumes? (y/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🗑️  Removing Docker containers and volumes..."
    docker-compose down -v
    docker system prune -f
fi

echo "✅ Clean completed!"
echo ""
echo "🔄 To reinstall dependencies:"
echo "   npm run install:all"
