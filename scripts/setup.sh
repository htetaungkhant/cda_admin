#!/bin/bash

# Setup script for CDA Admin Panel
# This script installs all required dependencies and sets up the development environment

echo "🚀 Setting up CDA Admin Panel..."

# Install missing Radix UI dependencies that Shadcn UI requires
echo "📦 Installing Radix UI dependencies..."
npm install @radix-ui/react-slot @radix-ui/react-label @radix-ui/react-form

# Install additional peer dependencies that might be missing
echo "📦 Installing additional dependencies..."
npm install @hookform/resolvers@^5.2.1 react-hook-form@^7.62.0

# Create environment file if it doesn't exist
if [ ! -f .env.local ]; then
    echo "⚙️  Creating environment file..."
    cp .env.local.example .env.local
    echo "📝 Please update .env.local with your API configuration:"
    echo "   - NEXT_PUBLIC_API_URL: /api/proxy"
    echo "   - API_HOST: Your upstream API host URL (server-only)"
    echo "   - API_KEY: Your upstream API key (server-only)"
fi

# Clear Next.js cache
echo "🧹 Clearing Next.js cache..."
rm -rf .next

echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Update .env.local with your API URL and API key"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Open http://localhost:3000 in your browser"
