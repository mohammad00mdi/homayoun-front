#!/bin/bash

echo "🚀 Starting Homayon project deployment..."

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build completed successfully!"
    echo "🌐 Starting production server..."
    npm run start
else
    echo "❌ Build failed! Please check the errors above."
    exit 1
fi
