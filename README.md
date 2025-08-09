# CDA Admin Panel

Cambridge Driving Academy Admin Panel built with Next.js 15, TypeScript, and Shadcn UI.

## 🚨 Development Standards

**CRITICAL: This project follows strict development standards outlined in [DEVELOPER_INSTRUCTIONS.md](./DEVELOPER_INSTRUCTIONS.md).**

### Import Organization (Mandatory)
All files must follow the exact 4-group import structure:
1. **React/Next.js imports**
2. **Third-party libraries** 
3. **@/ alias imports** (alphabetically sorted)
4. **Relative imports**

### SSR-First Development
- Use **Server Components by default**
- Use **Client Components** (`'use client'`) only when necessary for interactivity
- Prioritize **SSR/SSG** for better performance and SEO
- Follow Next.js 15 App Router best practices

### Code Quality
- ESLint enforces import ordering automatically
- All components must follow SOLID principles
- TypeScript strict mode enabled
- Comprehensive error handling required

## Features

- 🔐 **Secure Authentication** - JWT-based authentication with refresh tokens
- 🎨 **Modern UI** - Built with Shadcn UI components and Tailwind CSS
- 🔒 **Protected Routes** - Automatic redirection for unauthenticated users
- 📱 **Responsive Design** - Mobile-first approach with beautiful design
- ⚡ **Performance Optimized** - Built with Next.js 15 SSR and React 19
- 🛡️ **Type Safe** - Full TypeScript support with Zod validation
- 🎯 **SOLID Principles** - Clean architecture following best practices
- 🚀 **SSR-First** - Server-Side Rendering for optimal performance

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cda_admin
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update the `.env.local` file with your API configuration:
   ```env
  # Client calls the local proxy only
  NEXT_PUBLIC_API_URL=/api/proxy
  # Server-only secrets
  API_HOST=https://your-api-domain.com
  API_KEY=your-api-key-here
   NODE_ENV=development
   ```

4. **Quick Setup (Recommended)**
   ```bash
   npm run setup
   ```
   This will automatically install missing dependencies and set up your environment.

5. **Run the development server**
   ```bash
   npm run dev
   ```

### Alternative Setup

You can also run the setup script directly:
```bash
chmod +x scripts/setup.sh && ./scripts/setup.sh
```

### Project Validation

To validate your project setup, run:
```bash
npm run validate
```

This will check that all required files, dependencies, and configurations are properly set up.

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Authentication

The application uses the following authentication endpoints:

### Login
- **Endpoint:** `POST /auth/login`
- **Request:**
  ```json
  {
    "email": "user@example.com",
    "password": "password123"
  }
  ```
- **Response:**
  ```json
  {
    "token": "jwt-access-token",
    "username": "username",
    "email": "user@example.com",
    "refreshToken": "refresh-token-uuid",
    "createdAt": "2025-07-17T14:41:30.217Z",
    "updatedAt": "2025-07-17T14:41:30.217Z"
  }
  ```

### Refresh Token
- **Endpoint:** `POST /auth/refresh-token`
- **Request:**
  ```json
  {
    "refreshToken": "refresh-token-uuid"
  }
  ```
- **Response:**
  ```json
  {
    "token": "new-jwt-access-token"
  }
  ```

## Architecture

### Project Structure

```
app/
├── (dashboard)/              # Dashboard route group
│   └── welcome/              # Welcome page route
│       ├── layout.tsx        # Welcome layout with header
│       └── page.tsx          # Welcome page content
├── login/
│   └── page.tsx              # Login page
├── layout.tsx                # Root layout with AuthProvider
└── page.tsx                  # Root redirect to welcome

components/
├── ui/                       # Shadcn UI components
│   ├── button.tsx
│   ├── card.tsx
│   ├── form.tsx
│   ├── input.tsx
│   ├── label.tsx
│   └── error-display.tsx     # Custom error display component
├── auth/
│   └── protected-route.tsx   # Route protection component
└── header.tsx                # Main application header

docs/                         # Documentation folder
├── IMPLEMENTATION.md         # Implementation details
├── TROUBLESHOOTING.md        # Troubleshooting guide
├── ERROR_HANDLING_EXAMPLES.md # Error handling examples
└── README.md                 # Documentation index

hooks/
└── use-auth.tsx             # Authentication context and hooks

lib/
├── constants.ts             # API endpoints and configuration
├── env.ts                   # Environment configuration
├── token-storage.ts         # Secure token storage
├── utils.ts                 # Utility functions
└── validations.ts           # Zod validation schemas

scripts/                      # Development and automation scripts
├── setup.sh                 # Automated project setup
└── validate.sh              # Project validation script

services/
├── api-client.ts            # HTTP client service
└── auth-service.ts          # Authentication service

types/
└── auth.ts                  # Authentication type definitions
```

### Key Components

1. **AuthProvider** - React context for global authentication state
2. **ProtectedRoute** - Component for protecting routes that require authentication
3. **Header** - Application header with user information and logout functionality
4. **Welcome Layout** - Protected route layout with header and main content area
5. **LoginPage** - Beautiful login form with validation

### Security Features

- JWT token storage in localStorage
- Automatic token refresh
- Form validation with Zod
- Protected routes with automatic redirection
- Error handling and user feedback
- XSS protection with proper input sanitization

## Usage

### Login
1. Navigate to `/login` (or you'll be redirected if not authenticated)
2. Enter your email and password
3. Click "Sign In"
4. You'll be redirected to the dashboard upon successful authentication

### Dashboard
- View your account information
- Access to admin features (to be implemented)
- Secure logout functionality

### Logout
- Click the logout button in the header
- All tokens will be cleared
- You'll be redirected to the login page

## Development Guidelines

This project follows the [SOLID principles](./DEVELOPER_INSTRUCTIONS.md) and modern React/Next.js best practices:

- **Component Architecture:** Container/Presenter pattern
- **State Management:** React Context with custom hooks
- **Type Safety:** Full TypeScript coverage with Zod validation
- **UI Components:** Shadcn UI for consistent design
- **Error Handling:** Comprehensive error boundaries and user feedback
- **Performance:** Code splitting, memoization, and optimization

## API Integration

The application is designed to work with any backend API that follows the authentication contract shown above. The client should call the local proxy (`NEXT_PUBLIC_API_URL=/api/proxy`). Configure `API_HOST` and `API_KEY` on the server (in `.env.local`) so the proxy attaches credentials securely.

### Required Headers
All API requests will automatically include:
- `Content-Type: application/json`
- `x-api-key: YOUR_API_KEY` (from environment)
- `Authorization: Bearer TOKEN` (when authenticated)

### Error Response Formats
The application handles multiple error response formats:

#### Simple Error
```json
{"error": "Invalid email or password"}
```

#### Message Format
```json
{"message": "User not found"}
```

#### Validation Errors
```json
{
  "message": "Validation error",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    },
    {
      "field": "password", 
      "message": "Password must be at least 8 characters"
    }
  ]
}
```

## Contributing

1. Follow the [Developer Instructions](./DEVELOPER_INSTRUCTIONS.md)
2. Ensure all TypeScript types are properly defined
3. Add proper error handling
4. Write tests for new functionality
5. Follow the established code style

## Troubleshooting

If you encounter any issues, please refer to the [Troubleshooting Guide](./docs/TROUBLESHOOTING.md) for common problems and solutions.

## Documentation

- [Implementation Details](./docs/IMPLEMENTATION.md) - Comprehensive overview of the authentication system
- [Developer Instructions](./DEVELOPER_INSTRUCTIONS.md) - Coding standards and best practices
- [Troubleshooting Guide](./docs/TROUBLESHOOTING.md) - Common issues and solutions
- [Error Handling Examples](./docs/ERROR_HANDLING_EXAMPLES.md) - Error format examples and test cases

## License

[Your License Here]
