#!/bin/bash

# Quick start script for AIHR

echo "🚀 Starting AI-Driven Recruitment Assistant..."

# Check if node_modules exists for backend
if [ ! -d "node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    npm install
fi

# Check if node_modules exists for frontend
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend
    npm install
    cd ..
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚙️  Creating .env file from template..."
    cp .env.example .env
    echo "✅ Please edit .env file with your configuration"
fi

echo "✅ Dependencies installed!"
echo ""
echo "To start the application:"
echo "  1. Start backend:  npm run dev    (in root directory)"
echo "  2. Start frontend: npm run dev    (in frontend directory)"
echo ""
echo "Or use Docker: docker-compose up -d"

