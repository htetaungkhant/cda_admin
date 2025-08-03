# Troubleshooting Guide

## Common Issues and Solutions

### 1. Build/Development Server Errors

#### TypeScript Errors
If you see TypeScript compilation errors, check:

1. **Missing types**: Ensure all type definitions are properly imported
2. **Path mapping**: Verify `@/*` paths are configured in `tsconfig.json`
3. **React imports**: Check if React components are properly imported

#### Missing Dependencies
Common missing peer dependencies:
```bash
npm install @radix-ui/react-slot @radix-ui/react-label
```

#### Environment Variables
Make sure `.env.local` exists with:
```env
NEXT_PUBLIC_API_URL=http://your-api-server
NEXT_PUBLIC_API_KEY=your-api-key-here
NODE_ENV=development
```

### 2. Authentication Issues

#### API Connection
- Verify the API endpoint is correct in `.env.local`
- Check if the backend server is running
- Ensure CORS is properly configured on the backend

#### Token Storage
- Clear browser localStorage if experiencing authentication loops
- Check browser console for storage errors

### 3. UI Component Issues

#### Shadcn UI Components
If components are missing, add them:
```bash
npx shadcn@latest add button card input form label alert skeleton
```

#### CSS/Styling Issues
- Ensure Tailwind CSS is properly configured
- Check if `globals.css` imports are correct

### 4. Development Commands

#### Clean Build
```bash
# Clear Next.js cache
rm -rf .next
npm run dev
```

#### Dependency Issues
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### 5. Runtime Errors

#### React Hydration Errors
- Ensure server and client render the same content
- Check for `useEffect` dependencies

#### Authentication Context Errors
- Verify AuthProvider wraps the entire app
- Check hook usage outside of provider

## Debug Steps

1. **Check the browser console** for JavaScript errors
2. **Verify file structure** matches the documentation
3. **Test API endpoints** using Postman or curl
4. **Clear browser cache** and localStorage
5. **Restart development server** after making changes

## Getting Help

If issues persist:
1. Check the browser console for specific error messages
2. Verify all files exist as described in the project structure
3. Ensure all dependencies are properly installed
4. Test with a fresh browser session (incognito mode)
