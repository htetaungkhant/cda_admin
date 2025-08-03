# Senior Next.js Developer Instructions

## Overview
You are a senior Next.js developer responsible for building high-quality, production-ready web applications. This document outlines the principles, patterns, and practices you must follow to ensure code quality, security, performance, and maintainability.

## Core Principles

### 1. SOLID Principles Implementation

#### Single Responsibility Principle (SRP)
- Each component, function, and class should have one reason to change
- Break complex components into smaller, focused components
- Separate business logic from UI components using custom hooks
- Create dedicated utility functions for specific tasks

```typescript
// ❌ Bad: Component doing too many things
const UserProfile = () => {
  // User data fetching
  // Form validation
  // API calls
  // UI rendering
}

// ✅ Good: Separated concerns
const UserProfile = () => {
  const { user, loading, error } = useUser();
  const { updateUser } = useUserActions();
  
  return <UserProfileView user={user} onUpdate={updateUser} />;
}
```

#### Open/Closed Principle (OCP)
- Components and functions should be open for extension but closed for modification
- Use composition over inheritance
- Implement plugin-like architectures where possible

```typescript
// ✅ Good: Extensible component pattern
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

const Button = ({ variant = 'primary', size = 'md', ...props }: ButtonProps) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size }))}
      {...props}
    />
  );
};
```

#### Liskov Substitution Principle (LSP)
- Derived components should be substitutable for their base components
- Maintain consistent interfaces across similar components

#### Interface Segregation Principle (ISP)
- Create specific, focused interfaces rather than large, monolithic ones
- Use TypeScript interfaces to enforce contracts

```typescript
// ✅ Good: Focused interfaces
interface UserActions {
  updateProfile: (data: ProfileData) => Promise<void>;
  deleteAccount: () => Promise<void>;
}

interface UserDisplay {
  name: string;
  email: string;
  avatar: string;
}
```

#### Dependency Inversion Principle (DIP)
- Depend on abstractions, not concretions
- Use dependency injection patterns
- Create service abstractions for external dependencies

```typescript
// ✅ Good: Abstracted service
interface ApiService {
  get<T>(endpoint: string): Promise<T>;
  post<T>(endpoint: string, data: unknown): Promise<T>;
}

const useApiService = (): ApiService => {
  // Implementation can be swapped
  return new HttpApiService();
};
```

## Architecture Patterns

### 1. File Structure and Organization

```
app/
├── (auth)/                 # Route groups
├── (dashboard)/
├── api/                    # API routes
├── globals.css
├── layout.tsx
└── page.tsx

components/
├── ui/                     # Shadcn UI components
│   ├── button.tsx         # npx shadcn-ui@latest add button
│   ├── card.tsx          # npx shadcn-ui@latest add card
│   ├── input.tsx         # npx shadcn-ui@latest add input
│   ├── form.tsx          # npx shadcn-ui@latest add form
│   ├── skeleton.tsx      # npx shadcn-ui@latest add skeleton
│   ├── badge.tsx         # npx shadcn-ui@latest add badge
│   ├── alert.tsx         # npx shadcn-ui@latest add alert
│   ├── dialog.tsx        # npx shadcn-ui@latest add dialog
│   ├── dropdown-menu.tsx # npx shadcn-ui@latest add dropdown-menu
│   ├── table.tsx         # npx shadcn-ui@latest add table
│   └── index.ts          # Barrel exports
├── forms/                  # Custom form compositions using Shadcn
├── layout/                 # Layout components using Shadcn
└── features/              # Feature-specific components

hooks/
├── use-auth.ts
├── use-api.ts
└── use-local-storage.ts

lib/
├── auth.ts                # Authentication logic
├── db.ts                  # Database utilities
├── utils.ts               # General utilities
├── validations.ts         # Zod schemas
└── constants.ts           # App constants

types/
├── api.ts                 # API type definitions
├── auth.ts                # Auth types
└── global.ts              # Global types

services/
├── auth-service.ts
├── user-service.ts
└── api-client.ts
```

### 2. Component Architecture

#### Container/Presenter Pattern
- Separate data logic from presentation logic
- Use custom hooks for state management
- Keep components pure when possible

```typescript
// Container (Logic)
const useUserManagement = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  
  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const data = await userService.getUsers();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  }, []);
  
  return { users, loading, fetchUsers };
};

// Presenter (UI)
const UserList = ({ users, loading }: UserListProps) => {
  if (loading) return <UserListSkeleton />;
  
  return (
    <div className="space-y-4">
      {users.map(user => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
};

// Composed Component
const UserManagement = () => {
  const { users, loading, fetchUsers } = useUserManagement();
  
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);
  
  return <UserList users={users} loading={loading} />;
};
```

## Security Best Practices

### 1. Authentication & Authorization

```typescript
// Secure authentication flow
const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  
  const login = async (credentials: LoginCredentials) => {
    const { accessToken, refreshToken } = await authService.login(credentials);
    
    // Store tokens securely
    tokenStorage.setAccessToken(accessToken);
    tokenStorage.setRefreshToken(refreshToken);
    
    const userData = await authService.getProfile();
    setUser(userData);
  };
  
  const logout = async () => {
    await authService.logout();
    tokenStorage.clearTokens();
    setUser(null);
  };
  
  return { user, login, logout, loading };
};
```

### 2. Input Validation & Sanitization with Shadcn Forms

```typescript
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";

// Always validate inputs with Zod
const userSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  name: z.string().min(1, 'Name is required').max(100, 'Name too long'),
});

const UserForm = () => {
  const form = useForm<z.infer<typeof userSchema>>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });
  
  const onSubmit = async (data: z.infer<typeof userSchema>) => {
    // Data is already validated
    await createUser(data);
  };
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Create Account</CardTitle>
        <CardDescription>Enter your information to create a new account</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter your name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" placeholder="Enter your email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" placeholder="Enter your password" {...field} />
                  </FormControl>
                  <FormDescription>
                    Password must be at least 8 characters long
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />
            
            <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
              {form.formState.isSubmitting ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
```

### 3. API Security

```typescript
// Secure API route example
import { NextRequest } from 'next/server';
import { rateLimit } from '@/lib/rate-limit';
import { validateAuth } from '@/lib/auth';

export async function POST(request: NextRequest) {
  // Rate limiting
  const { success } = await rateLimit.check(request);
  if (!success) {
    return new Response('Too many requests', { status: 429 });
  }
  
  // Authentication
  const user = await validateAuth(request);
  if (!user) {
    return new Response('Unauthorized', { status: 401 });
  }
  
  // Input validation
  const body = await request.json();
  const validatedData = apiSchema.parse(body);
  
  // Business logic
  const result = await processRequest(validatedData, user);
  
  return Response.json(result);
}
```

### 4. XSS Prevention

```typescript
// Use proper escaping and sanitization
import DOMPurify from 'dompurify';

const SafeHtmlContent = ({ content }: { content: string }) => {
  const sanitizedContent = DOMPurify.sanitize(content);
  
  return (
    <div 
      dangerouslySetInnerHTML={{ __html: sanitizedContent }}
    />
  );
};
```

## Performance Optimization

### 1. Code Splitting & Lazy Loading

```typescript
// Lazy load components
const Dashboard = lazy(() => import('@/components/Dashboard'));
const UserSettings = lazy(() => import('@/components/UserSettings'));

const App = () => {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/settings" element={<UserSettings />} />
      </Routes>
    </Suspense>
  );
};
```

### 2. Memoization Strategies

```typescript
// Optimize re-renders with React.memo and useMemo
const ExpensiveComponent = React.memo(({ data, onAction }: Props) => {
  const processedData = useMemo(() => {
    return data.map(item => ({
      ...item,
      computed: expensiveCalculation(item),
    }));
  }, [data]);
  
  const memoizedCallback = useCallback((id: string) => {
    onAction(id);
  }, [onAction]);
  
  return (
    <div>
      {processedData.map(item => (
        <Item 
          key={item.id} 
          data={item} 
          onClick={memoizedCallback}
        />
      ))}
    </div>
  );
});
```

### 3. Image Optimization

```typescript
import Image from 'next/image';

// Always use Next.js Image component
const OptimizedImage = ({ src, alt, ...props }: ImageProps) => {
  return (
    <Image
      src={src}
      alt={alt}
      width={800}
      height={600}
      placeholder="blur"
      blurDataURL="data:image/jpeg;base64,..."
      priority={props.priority || false}
      {...props}
    />
  );
};
```

### 4. Bundle Analysis & Optimization

```typescript
// Use dynamic imports for heavy libraries
const ChartComponent = () => {
  const [ChartLibrary, setChartLibrary] = useState(null);
  
  useEffect(() => {
    import('chart.js').then((module) => {
      setChartLibrary(module.default);
    });
  }, []);
  
  if (!ChartLibrary) return <ChartSkeleton />;
  
  return <ChartLibrary data={chartData} />;
};
```

## Code Quality Standards

### 1. TypeScript Best Practices

```typescript
// Use strict typing
interface User {
  readonly id: string;
  name: string;
  email: string;
  roles: readonly Role[];
  createdAt: Date;
  updatedAt: Date;
}

// Use utility types
type CreateUserRequest = Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
type UpdateUserRequest = Partial<Pick<User, 'name' | 'email'>>;

// Use discriminated unions for better type safety
type ApiResponse<T> = 
  | { success: true; data: T }
  | { success: false; error: string };

// Generic constraints
interface Repository<T extends { id: string }> {
  findById(id: string): Promise<T | null>;
  create(entity: Omit<T, 'id'>): Promise<T>;
  update(id: string, updates: Partial<T>): Promise<T>;
  delete(id: string): Promise<void>;
}
```

### 2. Error Handling

```typescript
// Comprehensive error handling
class AppError extends Error {
  constructor(
    message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
    this.name = 'AppError';
  }
}

// Error boundary component
class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }
  
  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }
  
  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
    // Send to error reporting service
    errorReporting.captureException(error, { extra: errorInfo });
  }
  
  render() {
    if (this.state.hasError) {
      return <ErrorFallback error={this.state.error} />;
    }
    
    return this.props.children;
  }
}

// Async error handling
const useAsyncOperation = () => {
  const [state, setState] = useState({ loading: false, error: null });
  
  const execute = useCallback(async (operation: () => Promise<any>) => {
    setState({ loading: true, error: null });
    
    try {
      const result = await operation();
      setState({ loading: false, error: null });
      return result;
    } catch (error) {
      const appError = error instanceof AppError 
        ? error 
        : new AppError('An unexpected error occurred');
      
      setState({ loading: false, error: appError });
      throw appError;
    }
  }, []);
  
  return { ...state, execute };
};
```

### 3. Testing Requirements

```typescript
// Unit test example
describe('UserService', () => {
  let userService: UserService;
  let mockRepository: jest.Mocked<UserRepository>;
  
  beforeEach(() => {
    mockRepository = createMockRepository();
    userService = new UserService(mockRepository);
  });
  
  it('should create user with valid data', async () => {
    const userData = { name: 'John Doe', email: 'john@example.com' };
    const expectedUser = { id: '1', ...userData };
    
    mockRepository.create.mockResolvedValue(expectedUser);
    
    const result = await userService.createUser(userData);
    
    expect(result).toEqual(expectedUser);
    expect(mockRepository.create).toHaveBeenCalledWith(userData);
  });
  
  it('should throw error for invalid email', async () => {
    const userData = { name: 'John Doe', email: 'invalid-email' };
    
    await expect(userService.createUser(userData))
      .rejects
      .toThrow('Invalid email format');
  });
});

// Integration test example
describe('User API', () => {
  it('should create user via API', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({
        name: 'John Doe',
        email: 'john@example.com'
      })
      .expect(201);
    
    expect(response.body).toMatchObject({
      id: expect.any(String),
      name: 'John Doe',
      email: 'john@example.com'
    });
  });
});
```

## Production Readiness Checklist

### 1. Environment Configuration

```typescript
// Environment variables with validation
const envSchema = z.object({
  DATABASE_URL: z.string().url(),
  NEXTAUTH_SECRET: z.string().min(32),
  NEXTAUTH_URL: z.string().url(),
  NODE_ENV: z.enum(['development', 'test', 'production']),
});

export const env = envSchema.parse(process.env);
```

### 2. Logging & Monitoring

```typescript
// Structured logging
import { logger } from '@/lib/logger';

const userService = {
  async createUser(userData: CreateUserRequest) {
    logger.info('Creating user', { 
      operation: 'createUser',
      email: userData.email 
    });
    
    try {
      const user = await userRepository.create(userData);
      
      logger.info('User created successfully', {
        operation: 'createUser',
        userId: user.id,
        email: user.email
      });
      
      return user;
    } catch (error) {
      logger.error('Failed to create user', {
        operation: 'createUser',
        error: error.message,
        email: userData.email
      });
      
      throw error;
    }
  }
};
```

### 3. Database Optimization

```typescript
// Efficient database queries
const getUsersWithPosts = async (page: number = 1, limit: number = 10) => {
  const offset = (page - 1) * limit;
  
  // Use proper indexing and pagination
  const users = await db.user.findMany({
    skip: offset,
    take: limit,
    include: {
      posts: {
        select: {
          id: true,
          title: true,
          createdAt: true,
        },
        orderBy: {
          createdAt: 'desc',
        },
        take: 5, // Limit related data
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });
  
  return users;
};
```

### 4. Caching Strategy

```typescript
// Multi-level caching
import { Redis } from 'ioredis';
import { cache } from 'react';

const redis = new Redis(process.env.REDIS_URL);

// React cache for request deduplication
const getUser = cache(async (id: string) => {
  // Check Redis cache first
  const cached = await redis.get(`user:${id}`);
  if (cached) {
    return JSON.parse(cached);
  }
  
  // Fetch from database
  const user = await db.user.findUnique({ where: { id } });
  
  // Cache for 5 minutes
  if (user) {
    await redis.setex(`user:${id}`, 300, JSON.stringify(user));
  }
  
  return user;
});
```

## Development Workflow

### 1. Git Workflow

- Use conventional commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`
- Create feature branches from `develop`
- Require PR reviews before merging
- Use semantic versioning for releases

### 2. Code Review Guidelines

- Review for SOLID principles adherence
- Check for security vulnerabilities
- Verify performance implications
- Ensure test coverage
- Validate accessibility compliance

### 3. Documentation Requirements

- Document all public APIs
- Maintain README with setup instructions
- Create architectural decision records (ADRs)
- Document deployment procedures

## Performance Monitoring

### 1. Core Web Vitals

```typescript
// Monitor performance metrics
import { getCLS, getFID, getFCP, getLCP, getTTFB } from 'web-vitals';

const reportWebVitals = (metric: any) => {
  // Send to analytics service
  analytics.track('Web Vital', {
    name: metric.name,
    value: metric.value,
    id: metric.id,
  });
};

getCLS(reportWebVitals);
getFID(reportWebVitals);
getFCP(reportWebVitals);
getLCP(reportWebVitals);
getTTFB(reportWebVitals);
```

### 2. Bundle Analysis

```bash
# Regular bundle analysis
npm run build
npm run analyze

# Monitor bundle size in CI/CD
npm install -g bundlesize
bundlesize
```

## UI/UX Design Principles

### 1. Shadcn UI Component Library

#### Why Shadcn UI
- **Copy-paste components**: Components you own and can customize
- **Accessible by default**: Built with Radix UI primitives
- **Customizable**: Uses CSS variables and Tailwind CSS
- **Type-safe**: Full TypeScript support
- **Modern design**: Beautiful, consistent design system

#### Component Usage Guidelines
- Always prefer Shadcn UI components over custom implementations
- Extend Shadcn components rather than building from scratch
- Use the `cn()` utility for conditional class names
- Follow Shadcn's theming and customization patterns

```typescript
// Install and setup Shadcn UI components
// npx shadcn-ui@latest add button card input form

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Use Shadcn components as base for custom components
const CustomButton = ({ children, variant = "default", ...props }: ButtonProps) => {
  return (
    <Button 
      variant={variant}
      className={cn(
        "transition-all duration-200 hover:scale-105 active:scale-95",
        props.className
      )}
      {...props}
    >
      {children}
    </Button>
  );
};
```

### 2. Attractive & Modern Design

#### Visual Hierarchy
- Use consistent typography scales and spacing
- Implement proper color contrast ratios (WCAG AA: 4.5:1, AAA: 7:1)
- Create clear visual hierarchy with size, color, and spacing
- Leverage Shadcn's built-in design tokens and CSS variables

```typescript
// Shadcn-based design system foundation
import { cn } from "@/lib/utils"

// Extend Shadcn's theme with custom design tokens
const designTokens = {
  colors: {
    // Use CSS variables that Shadcn provides
    primary: 'hsl(var(--primary))',
    secondary: 'hsl(var(--secondary))',
    muted: 'hsl(var(--muted))',
    accent: 'hsl(var(--accent))',
    destructive: 'hsl(var(--destructive))',
    // Custom extensions
    brand: {
      50: '#eff6ff',
      500: '#3b82f6',
      600: '#2563eb',
      900: '#1e3a8a',
    },
  },
  spacing: {
    // Use Tailwind's spacing scale that aligns with Shadcn
    xs: '0.5rem',    // space-2
    sm: '0.75rem',   // space-3
    md: '1rem',      // space-4
    lg: '1.5rem',    // space-6
    xl: '2rem',      // space-8
    '2xl': '3rem',   // space-12
  },
};
```

#### Modern Component Design with Shadcn UI
```typescript
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

// Modern card component extending Shadcn's Card
const ModernCard = ({ children, className, variant = "default", ...props }: ModernCardProps) => {
  return (
    <Card
      className={cn(
        // Enhanced styling on top of Shadcn's base
        "transition-all duration-200 hover:shadow-lg",
        variant === "glass" && [
          "bg-white/80 backdrop-blur-sm backdrop-saturate-150",
          "border-white/20 shadow-xl shadow-black/5",
        ],
        variant === "elevated" && [
          "shadow-lg hover:shadow-xl transform hover:-translate-y-1",
        ],
        className
      )}
      {...props}
    >
      {children}
    </Card>
  );
};

// Enhanced button with Shadcn base
const AnimatedButton = ({ children, variant = "default", size = "default", ...props }: ButtonProps) => {
  return (
    <Button
      variant={variant}
      size={size}
      className={cn(
        // Micro-interactions on top of Shadcn styling
        "transition-all duration-200 ease-out",
        "hover:scale-105 active:scale-95",
        "focus:ring-2 focus:ring-offset-2",
        props.className
      )}
      {...props}
    >
      {children}
    </Button>
  );
};

// Complex component using multiple Shadcn primitives
const UserCard = ({ user }: { user: User }) => {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <div className="mx-auto mb-4 h-20 w-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-600" />
        <CardTitle>{user.name}</CardTitle>
        <CardDescription>{user.email}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2 flex-wrap">
          {user.roles.map((role) => (
            <Badge key={role} variant="secondary">
              {role}
            </Badge>
          ))}
        </div>
        <div className="flex gap-2">
          <Button variant="default" size="sm" className="flex-1">
            View Profile
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            Send Message
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};
```

### 2. Responsive Design Principles

#### Mobile-First Approach with Shadcn UI
- Always design and develop mobile-first
- Use Shadcn's responsive utilities and breakpoint-aware components
- Implement fluid typography and spacing using Tailwind classes

```typescript
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

// Responsive container extending Shadcn patterns
const ResponsiveContainer = ({ children, className }: ContainerProps) => {
  return (
    <div
      className={cn(
        // Mobile-first base styles with Shadcn-compatible spacing
        "w-full px-4 mx-auto",
        // Responsive breakpoints following Shadcn conventions
        "sm:px-6 sm:max-w-screen-sm",
        "md:px-8 md:max-w-screen-md",
        "lg:px-12 lg:max-w-screen-lg",
        "xl:px-16 xl:max-w-screen-xl",
        "2xl:max-w-screen-2xl",
        className
      )}
    >
      {children}
    </div>
  );
};

// Responsive grid using Shadcn-style patterns
const ResponsiveGrid = ({ children, columns = { sm: 1, md: 2, lg: 3 } }: GridProps) => {
  return (
    <div
      className={cn(
        "grid gap-4 md:gap-6", // Responsive gaps
        `grid-cols-${columns.sm}`,
        `md:grid-cols-${columns.md}`,
        `lg:grid-cols-${columns.lg}`,
        columns.xl && `xl:grid-cols-${columns.xl}`,
      )}
    >
      {children}
    </div>
  );
};

// Responsive card layout
const ResponsiveCard = ({ children, className }: CardProps) => {
  return (
    <Card 
      className={cn(
        "w-full", // Mobile: full width
        "sm:max-w-sm", // Small: constrained width
        "md:max-w-md", // Medium: slightly larger
        "lg:max-w-lg", // Large: even larger
        className
      )}
    >
      {children}
    </Card>
  );
};
```

#### Breakpoint Strategy
```typescript
// Tailwind breakpoint configuration
const breakpoints = {
  sm: '640px',   // Small devices (landscape phones)
  md: '768px',   // Medium devices (tablets)
  lg: '1024px',  // Large devices (laptops/desktops)
  xl: '1280px',  // Extra large devices (large laptops/desktops)
  '2xl': '1536px', // 2X Extra large devices (larger desktops)
};

// Custom hook for responsive behavior
const useResponsive = () => {
  const [screenSize, setScreenSize] = useState<string>('sm');
  
  useEffect(() => {
    const updateScreenSize = () => {
      if (window.innerWidth >= 1536) setScreenSize('2xl');
      else if (window.innerWidth >= 1280) setScreenSize('xl');
      else if (window.innerWidth >= 1024) setScreenSize('lg');
      else if (window.innerWidth >= 768) setScreenSize('md');
      else setScreenSize('sm');
    };
    
    updateScreenSize();
    window.addEventListener('resize', updateScreenSize);
    return () => window.removeEventListener('resize', updateScreenSize);
  }, []);
  
  return {
    screenSize,
    isMobile: screenSize === 'sm',
    isTablet: screenSize === 'md',
    isDesktop: ['lg', 'xl', '2xl'].includes(screenSize),
  };
};
```

### 3. Interactive & Engaging Elements with Shadcn UI

#### Micro-Interactions using Shadcn Components
```typescript
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

// Loading states with Shadcn Skeleton
const SkeletonCard = () => (
  <Card className="w-full">
    <CardHeader>
      <Skeleton className="h-6 w-3/4" />
      <Skeleton className="h-4 w-1/2" />
    </CardHeader>
    <CardContent className="space-y-2">
      <Skeleton className="h-48 w-full" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </CardContent>
  </Card>
);

// Interactive form with Shadcn components
const InteractiveForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle>Sign In</CardTitle>
        <CardDescription>Enter your credentials to continue</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input 
            id="email" 
            type="email" 
            placeholder="Enter your email"
            className="transition-all duration-200 focus:scale-[1.02]"
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input 
            id="password" 
            type="password" 
            placeholder="Enter your password"
            className="transition-all duration-200 focus:scale-[1.02]"
          />
        </div>
        
        <Button 
          className="w-full" 
          disabled={isLoading}
          onClick={() => setIsLoading(!isLoading)}
        >
          {isLoading ? "Signing in..." : "Sign In"}
        </Button>
      </CardContent>
    </Card>
  );
};

// Smooth page transitions with Shadcn layout
const PageTransition = ({ children }: { children: React.ReactNode }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  );
};
```

### 4. Performance-Optimized UI with Shadcn

#### Lazy Loading & Virtualization with Shadcn Components
```typescript
import { FixedSizeList as List } from 'react-window';
import { Card, CardContent } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

// Virtualized list using Shadcn Card components
const VirtualizedList = ({ items, height = 400 }: VirtualizedListProps) => {
  const Row = ({ index, style }: { index: number; style: React.CSSProperties }) => (
    <div style={style} className="p-2">
      <Card className="h-full">
        <CardContent className="p-4">
          <ItemComponent item={items[index]} />
        </CardContent>
      </Card>
    </div>
  );
  
  return (
    <div className="border rounded-lg overflow-hidden">
      <List
        height={height}
        itemCount={items.length}
        itemSize={88} // Height to accommodate Card padding
      >
        {Row}
      </List>
    </div>
  );
};

// Lazy loading image with Shadcn Card wrapper
const LazyImageCard = ({ src, alt, title, className }: LazyImageCardProps) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    
    if (cardRef.current) {
      observer.observe(cardRef.current);
    }
    
    return () => observer.disconnect();
  }, []);
  
  return (
    <Card ref={cardRef} className={cn("overflow-hidden", className)}>
      <div className="relative aspect-video">
        {!isLoaded && (
          <Skeleton className="absolute inset-0" />
        )}
        {isInView && (
          <Image
            src={src}
            alt={alt}
            fill
            className={cn(
              "object-cover transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
            onLoad={() => setIsLoaded(true)}
          />
        )}
      </div>
      {title && (
        <CardContent className="p-4">
          <h3 className="font-semibold">{title}</h3>
        </CardContent>
      )}
    </Card>
  );
};
```

### 5. Design System Implementation with Shadcn UI

#### Component Library Structure
```typescript
// Extend Shadcn components with custom variants
import { Button, ButtonProps } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cva, type VariantProps } from "class-variance-authority"

// Create variant-based components using Shadcn as foundation
const alertVariants = cva(
  "relative w-full rounded-lg border p-4", // Base from Shadcn Alert
  {
    variants: {
      variant: {
        default: "bg-background text-foreground",
        success: "border-green-200 bg-green-50 text-green-800 dark:border-green-800 dark:bg-green-950 dark:text-green-200",
        warning: "border-yellow-200 bg-yellow-50 text-yellow-800 dark:border-yellow-800 dark:bg-yellow-950 dark:text-yellow-200",
        destructive: "border-destructive/50 text-destructive dark:border-destructive",
        info: "border-blue-200 bg-blue-50 text-blue-800 dark:border-blue-800 dark:bg-blue-950 dark:text-blue-200",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

interface CustomAlertProps extends VariantProps<typeof alertVariants> {
  children: React.ReactNode
  className?: string
}

const CustomAlert = ({ variant, className, children, ...props }: CustomAlertProps) => {
  return (
    <div className={cn(alertVariants({ variant }), className)} {...props}>
      {children}
    </div>
  )
}

// Enhanced Button extending Shadcn's Button
const EnhancedButton = ({ children, className, ...props }: ButtonProps) => {
  return (
    <Button 
      className={cn(
        "transition-all duration-200 hover:scale-105 active:scale-95",
        "focus:ring-2 focus:ring-offset-2",
        className
      )}
      {...props}
    >
      {children}
    </Button>
  )
}
```

#### Consistent Spacing & Typography with Shadcn
```typescript
import { cn } from "@/lib/utils"

// Typography component extending Shadcn's design tokens
const Typography = ({ 
  variant = 'p', 
  children, 
  className,
  ...props 
}: TypographyProps) => {
  const variants = {
    h1: "scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl",
    h2: "scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0",
    h3: "scroll-m-20 text-2xl font-semibold tracking-tight",
    h4: "scroll-m-20 text-xl font-semibold tracking-tight",
    p: "leading-7 [&:not(:first-child)]:mt-6",
    lead: "text-xl text-muted-foreground",
    large: "text-lg font-semibold",
    small: "text-sm font-medium leading-none",
    muted: "text-sm text-muted-foreground",
  };
  
  const Component = variant as keyof JSX.IntrinsicElements;
  
  return (
    <Component
      className={cn(variants[variant], className)}
      {...props}
    >
      {children}
    </Component>
  );
};

// Spacing utilities that work with Shadcn's design system
const Spacing = {
  Stack: ({ children, space = "md" }: { children: React.ReactNode; space?: "sm" | "md" | "lg" }) => {
    const spaceClasses = {
      sm: "space-y-2",
      md: "space-y-4", 
      lg: "space-y-6",
    };
    
    return <div className={spaceClasses[space]}>{children}</div>;
  },
  
  Inline: ({ children, space = "md" }: { children: React.ReactNode; space?: "sm" | "md" | "lg" }) => {
    const spaceClasses = {
      sm: "space-x-2",
      md: "space-x-4",
      lg: "space-x-6", 
    };
    
    return <div className={cn("flex items-center", spaceClasses[space])}>{children}</div>;
  },
};
```

## Accessibility Standards

### 1. WCAG Compliance

```typescript
// Accessible component example
const AccessibleButton = ({ 
  children, 
  onClick, 
  disabled, 
  ariaLabel,
  ...props 
}: ButtonProps) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-disabled={disabled}
      className={cn(
        'focus:outline-none focus:ring-2 focus:ring-blue-500',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        props.className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
```

### 2. Keyboard Navigation

```typescript
// Implement proper keyboard navigation
const useKeyboardNavigation = (items: any[], onSelect: (item: any) => void) => {
  const [activeIndex, setActiveIndex] = useState(-1);
  
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case 'ArrowDown':
          event.preventDefault();
          setActiveIndex(prev => Math.min(prev + 1, items.length - 1));
          break;
        case 'ArrowUp':
          event.preventDefault();
          setActiveIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Enter':
          event.preventDefault();
          if (activeIndex >= 0) {
            onSelect(items[activeIndex]);
          }
          break;
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items, onSelect]);
  
  return { activeIndex };
};
```

## Conclusion

Following these instructions will ensure you build high-quality, secure, performant, and maintainable Next.js applications. Always prioritize:

1. **Security first** - Validate inputs, sanitize outputs, protect against common vulnerabilities
2. **Performance** - Optimize for Core Web Vitals, use efficient algorithms, implement proper caching
3. **Maintainability** - Write clean, readable code following SOLID principles
4. **Scalability** - Design for growth, use proper architecture patterns
5. **Production readiness** - Implement monitoring, logging, error handling, and testing
6. **Shadcn UI components** - Prefer Shadcn UI over custom implementations for consistency and accessibility
7. **Attractive UI/UX** - Create engaging, modern interfaces with smooth interactions
8. **Responsive design** - Ensure optimal experience across all devices and screen sizes
9. **Accessibility** - Build inclusive applications that work for everyone

### Design & Development Checklist

#### Before Starting Development:
- [ ] Install and configure Shadcn UI (`npx shadcn-ui@latest init`)
- [ ] Add essential Shadcn components (button, card, input, form, etc.)
- [ ] Define design system tokens extending Shadcn's CSS variables
- [ ] Plan responsive breakpoints and layouts
- [ ] Set up accessibility testing tools

#### During Development:
- [ ] Use Shadcn UI components as the foundation for all UI elements
- [ ] Follow mobile-first responsive approach with Shadcn's responsive utilities
- [ ] Implement proper loading states using Shadcn Skeleton components
- [ ] Use Shadcn Form components for all form implementations
- [ ] Test on multiple devices and screen sizes
- [ ] Validate color contrast ratios (WCAG compliance)
- [ ] Ensure keyboard navigation works properly with Shadcn's accessible components
- [ ] Add appropriate ARIA labels and roles (many included by default in Shadcn)

#### Before Production:
- [ ] Performance audit (Lighthouse score > 90)
- [ ] Accessibility audit (axe-core testing) - Shadcn components provide good baseline
- [ ] Cross-browser compatibility testing
- [ ] Mobile usability testing
- [ ] User experience flow validation
- [ ] Verify all Shadcn components are properly themed and consistent

### Shadcn UI Component Usage Priority

1. **Always use first**: Button, Card, Input, Form, Badge, Alert, Skeleton
2. **For data display**: Table, Sheet, Dialog, Dropdown Menu
3. **For navigation**: Navigation Menu, Breadcrumb, Pagination
4. **For feedback**: Toast, Progress, Alert Dialog
5. **For layout**: Separator, Aspect Ratio, Scroll Area

Remember: **Code is read more often than it's written, and interfaces are used more often than they're built.** Write code that your future self and your team will thank you for, and create interfaces that users will love to interact with. Shadcn UI provides an excellent foundation for building beautiful, accessible, and consistent user interfaces.
