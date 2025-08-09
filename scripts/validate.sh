#!/bin/bash

# Validation script for CDA Admin Panel
# This script checks if all components are properly set up and follow development standards

echo "🔍 Validating CDA Admin Panel setup..."

# Check import organization
echo "📦 Checking import organization..."
echo "Running ESLint to check import order compliance..."

if npm run lint:imports; then
    echo "✅ Import organization check passed"
else
    echo "❌ Import organization issues found. Please run 'npm run lint:fix' to auto-fix."
    echo "📋 Remember: Import order must be:"
    echo "   1. React/Next.js imports"
    echo "   2. Third-party libraries"
    echo "   3. @/ alias imports"
    echo "   4. Relative imports"
fi

# Check if required files exist
echo "📁 Checking file structure..."

required_files=(
    "types/auth.ts"
    "lib/constants.ts"
    "lib/validations.ts"
    "lib/token-storage.ts"
    "lib/env.ts"
    "services/api-client.ts"
    "services/auth-service.ts"
    "hooks/use-auth.tsx"
    "app/login/page.tsx"
    "app/(dashboard)/welcome/layout.tsx"
    "app/(dashboard)/welcome/page.tsx"
    "components/auth/protected-route.tsx"
    "components/header.tsx"
    ".env.local"
)

missing_files=()

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        missing_files+=("$file")
    fi
done

if [ ${#missing_files[@]} -eq 0 ]; then
    echo "✅ All required files are present"
else
    echo "❌ Missing files:"
    for file in "${missing_files[@]}"; do
        echo "   - $file"
    done
fi

# Check if Shadcn UI components exist
echo "🎨 Checking UI components..."

ui_components=(
    "components/ui/button.tsx"
    "components/ui/card.tsx"
    "components/ui/form.tsx"
    "components/ui/input.tsx"
    "components/ui/label.tsx"
)

missing_ui=()

for component in "${ui_components[@]}"; do
    if [ ! -f "$component" ]; then
        missing_ui+=("$component")
    fi
done

if [ ${#missing_ui[@]} -eq 0 ]; then
    echo "✅ All UI components are present"
else
    echo "❌ Missing UI components:"
    for component in "${missing_ui[@]}"; do
        echo "   - $component"
    done
    echo "Run: npx shadcn@latest add button card form input label"
fi

# Check environment file
echo "⚙️  Checking environment configuration..."

if [ -f ".env.local" ]; then
    if grep -q "NEXT_PUBLIC_API_URL" .env.local && grep -q "API_HOST" .env.local && grep -q "API_KEY" .env.local; then
        echo "✅ Environment file is configured"
    else
        echo "⚠️  Environment file exists but may need configuration (NEXT_PUBLIC_API_URL, API_HOST and API_KEY required)"
    fi
else
    echo "❌ Environment file missing - run: cp .env.local.example .env.local"
fi

# Check package.json dependencies
echo "📦 Checking dependencies..."

if npm list @hookform/resolvers &>/dev/null; then
    echo "✅ React Hook Form dependencies are installed"
else
    echo "❌ Missing React Hook Form dependencies"
    echo "Run: npm install @hookform/resolvers react-hook-form"
fi

if npm list @radix-ui/react-slot &>/dev/null; then
    echo "✅ Radix UI dependencies are installed"
else
    echo "❌ Missing Radix UI dependencies"
    echo "Run: npm install @radix-ui/react-slot @radix-ui/react-label"
fi

# Try to compile TypeScript
echo "🔧 Checking TypeScript compilation..."

if npx tsc --noEmit &>/dev/null; then
    echo "✅ TypeScript compilation successful"
else
    echo "❌ TypeScript compilation failed"
    echo "Run: npx tsc --noEmit to see detailed errors"
fi

echo ""
echo "🎯 Validation complete!"
echo ""
echo "If all checks pass, run 'npm run dev' to start the development server."
