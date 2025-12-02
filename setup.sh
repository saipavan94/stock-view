#!/bin/bash

echo "🚀 Stock View Setup"
echo "===================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

echo "✓ Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✓ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✓ Dependencies installed successfully"
    echo ""
    echo "✅ Setup complete!"
    echo ""
    echo "To start the application, run:"
    echo "  npm start"
    echo ""
    echo "Then visit: http://localhost:3000"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
