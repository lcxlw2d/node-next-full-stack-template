#!/bin/bash

# Development server startup script

echo "🚀 Starting Full-Stack Development Servers..."

# Check if MongoDB is running
if ! pgrep -x "mongod" > /dev/null && ! docker ps | grep -q "mongodb"; then
    echo "⚠️  MongoDB is not running. Starting with Docker..."
    docker-compose up -d mongodb
    sleep 5
fi

# Start both frontend and backend
echo "🔄 Starting frontend and backend servers..."
npm run dev
