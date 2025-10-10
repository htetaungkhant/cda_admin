# Senior Next.js Developer Instructions

## Overview
You are a senior Next.js developer responsible for building high-quality, production-ready web applications with **Server-Side Rendering (SSR) as the primary paradigm**. This document outlines the principles, patterns, and practices you must follow to ensure code quality, security, performance, and maintainability while leveraging Next.js's powerful SSR capabilities.

## CRITICAL: Codebase Analysis Before Development

**MANDATORY: Always check the existing codebase before creating new components, utilities, or services.**

### Pre-Development Checklist

Before writing any new code, you MUST:

1. **Search for Existing Implementations**
   - Use semantic search to find similar components or utilities
   - Check if the functionality already exists in a different form
   - Look for reusable patterns that can be extended

2. **Analyze Current Architecture**
   - Review the file structure and organization patterns
   - Understand naming conventions used in the project
   - Check how similar features are implemented
   - Understand the difference between global `components/` and page-specific `(components)/` folders

3. **Check Type Definitions**
   - Review `types/` folder for existing shared types
   - Ensure new types follow the established organization
   - Avoid duplicating existing type definitions

4. **Review Component Libraries**
   - Check `components/ui/` for available Shadcn components
   - Check page-specific `(components)/` folders for existing page components
   - Understand the component composition patterns
   - Look for existing custom components that can be reused
   - Understand the component composition patterns

5. **Examine Service Layer**
   - Review `services/` folder structure (server/, client/, shared/)
   - Check for existing API integrations
   - Understand authentication and data fetching patterns

### Examples of Required Analysis

```typescript
// ❌ WRONG: Creating without checking existing codebase
// Don't create this without first checking if InstructorCard already exists
const NewInstructorDisplay = ({ instructor }) => {
  return <div>{instructor.name}</div>;
};

// ✅ CORRECT: After checking codebase, extend existing patterns
// Found existing InstructorCard in components/ui/card.tsx
import { Card } from '@/components/ui/card';

// Extend the existing component instead of creating from scratch
const EnhancedInstructorCard = ({ instructor, showActions = false }) => {
  return (
    <Card>
      <div>{instructor.name}</div>
      <div>{instructor.drivingMode}</div>
      {showActions && <InstructorActions instructorId={instructor.id} />}
    </Card>
  );
};
```

### Codebase Consistency Rules

1. **Follow Existing Patterns**: Match the established code style and structure
2. **Reuse Before Creating**: Always prefer extending existing code over creating new
3. **Maintain Consistency**: Use the same naming conventions and file organization
4. **Respect Boundaries**: Follow the established separation (server/, client/, shared/)

### Tools for Codebase Analysis

- **File Search**: Use glob patterns to find similar files
- **Semantic Search**: Search for functionality using natural language
- **Grep Search**: Find specific patterns or implementations
- **Type Search**: Look for existing type definitions

```bash
# Example searches before creating new code
grep -r "UserCard" components/  # Check for existing user card components
find . -name "*auth*" -type f   # Find authentication-related files
grep -r "interface.*User" types/ # Check for user type definitions
```

## Import Statement Organization

**CRITICAL**: All import statements must follow this exact order with blank lines between groups:

```typescript
// Group 1: React and Next.js imports
import React, { useState, useEffect, useCallback } from 'react';
import { NextRequest, NextResponse } from 'next/server';
import Image from 'next/image';
import Link from 'next/link';
import { redirect } from 'next/navigation';

// Group 2: Third-party libraries
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import DOMPurify from 'dompurify';

// Group 3: Alias local paths (@/ imports)
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { authService } from '@/services/auth-service';

// Group 4: Absolute local paths (relative imports)
import { UserProfile } from '../components/UserProfile';
import { validateInput } from '../utils/validation';
import config from '../config';
```

**Example of correct import organization:**
```typescript
// ✅ CORRECT: Properly organized imports
import React, { useState, useEffect } from 'react';
import { NextRequest } from 'next/server';
import { redirect } from 'next/navigation';

import { z } from 'zod';
import { useForm } from 'react-hook-form';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { apiClient } from '@/services/api-client';

import { UserCard } from '../components/UserCard';
import { validateUser } from '../utils/user-validation';

// ❌ INCORRECT: Mixed import order
import { Button } from '@/components/ui/button';
import React, { useState } from 'react';
import { z } from 'zod';
import { UserCard } from '../components/UserCard';
```

## Core Principles

### SSR-First Development Philosophy

**Next.js 15 App Router with SSR** is the foundation of all development. Prioritize:

1. **Server Components by Default** - Use Client Components (`'use client'`) only when necessary
2. **Data Fetching on Server** - Fetch data in Server Components for better performance and SEO
3. **Static Generation** - Use Static Site Generation (SSG) when possible for maximum performance
4. **Streaming and Suspense** - Implement proper loading states with React 18 features
5. **SEO Optimization** - Leverage SSR for better search engine visibility

```typescript
// ✅ CORRECT: Server Component with SSR data fetching
import React from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { userService } from '@/services/user-service';

// Server Component - runs on server, better SEO and performance
async function UserDashboard({ userId }: { userId: string }) {
  // Data fetching happens on server
  const user = await userService.getUser(userId);
  const stats = await userService.getUserStats(userId);
  
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>User Profile</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{user.name}</p>
          <p>{user.email}</p>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Statistics</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Total Orders: {stats.totalOrders}</p>
        </CardContent>
      </Card>
    </div>
  );
}

// ❌ INCORRECT: Client Component for server-renderable content
'use client';

import React, { useState, useEffect } from 'react';

import { userService } from '@/services/user-service';

function UserDashboard({ userId }: { userId: string }) {
  const [user, setUser] = useState(null);
  
  useEffect(() => {
    // Client-side data fetching - slower, worse SEO
    userService.getUser(userId).then(setUser);
  }, [userId]);
  
  if (!user) return <div>Loading...</div>;
  
  return <div>{user.name}</div>;
}
```

### 1. SOLID Principles Implementation

#### Single Responsibility Principle (SRP)
- Each component, function, and class should have one reason to change
- Break complex components into smaller, focused components
- Separate business logic from UI components using custom hooks
- Create dedicated utility functions for specific tasks

```typescript
// ❌ Bad: Component doing too many things
'use client';

import React, { useState, useEffect } from 'react';

import { userService } from '@/services/user-service';

const UserProfile = () => {
  // User data fetching
  // Form validation
  // API calls
  // UI rendering
}

// ✅ Good: Separated concerns with SSR optimization
import React from 'react';

import { Card } from '@/components/ui/card';
import { UserProfileView } from '@/components/user/UserProfileView';
import { userService } from '@/services/user-service';

// Server Component for data fetching
async function UserProfile({ userId }: { userId: string }) {
  const user = await userService.getUser(userId); // SSR data fetching
  
  return <UserProfileView user={user} />; // Pure presentation component
}

// Client Component only for interactive features
'use client';

import React from 'react';

import { Button } from '@/components/ui/button';
import { useUserActions } from '@/hooks/use-user-actions';

function UserProfileActions({ userId }: { userId: string }) {
  const { updateUser } = useUserActions();
  
  return (
    <Button onClick={() => updateUser(userId)}>
      Update Profile
    </Button>
  );
}
```

#### Open/Closed Principle (OCP)
- Components and functions should be open for extension but closed for modification
- Use composition over inheritance
- Implement plugin-like architectures where possible

```typescript
// ✅ Good: Extensible component pattern with SSR support
import React from 'react';

import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const buttonVariants = cva(
  "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  children: React.ReactNode;
}

// Server Component by default - can be used in SSR
const Button = ({ variant, size, className, children, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
    </button>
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

### SSR-Optimized File Structure and Organization

**Next.js 15 App Router** with emphasis on Server Components and SSR:

#### Component Organization Guidelines

**Global Components** (`components/` folder):
- **Shared components** used across multiple pages
- **UI library components** (Shadcn UI)
- **Layout components** (headers, sidebars, footers)
- **Utility components** (error boundaries, providers)

**Page-Specific Components** (`(components)/` folders):
- **Components used only by a specific page**
- **Page-specific business logic components**
- **Local form components and filters**
- **Co-located with their parent page for better organization**

```typescript
// ✅ CORRECT: Page-specific component organization
// app/(dashboard)/instructors/page.tsx
import { InstructorList } from './(components)/instructor-list';
import { InstructorFilter } from './(components)/instructor-filter';

// ✅ CORRECT: Shared component usage
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Header } from '@/components/client/header';

// ❌ INCORRECT: Don't put page-specific components in global folder
import { InstructorList } from '@/components/client/instructor-list'; // Wrong!
```

**Decision Tree for Component Placement:**
1. **Is it used by multiple pages?** → Use global `components/` folder
2. **Is it page-specific?** → Use local `(components)/` folder
3. **Is it a UI primitive?** → Use `components/ui/` folder
4. **Is it a layout element?** → Use `components/layout/` folder

```
app/
├── (auth)/                 # Route groups - SSR by default
│   ├── login/
│   │   └── page.tsx       # Server Component login page
│   └── register/
│       └── page.tsx       # Server Component registration
├── (dashboard)/           # Protected route group
│   ├── layout.tsx         # Server Component layout with data fetching
│   ├── bookings/
│   │   ├── page.tsx      # Server Component bookings page with SSR
│   │   └── (components)/  # Page-specific components (route group)
│   │       └── BookingTable.tsx      # Client Component for booking table
│   ├── contact/
│   │   ├── page.tsx      # Server Component contact page with SSR
│   │   └── (components)/  # Page-specific components (route group)
│   │       └── ContactUsTable.tsx    # Client Component for contact table
│   ├── courses/
│   │   ├── page.tsx      # Server Component course list with SSR
│   │   ├── (components)/  # Page-specific components (route group)
│   │   │   ├── course-filter.tsx         # Client Component for filtering
│   │   │   ├── course-grid.tsx           # Client Component for course display
│   │   │   ├── courses-list.tsx          # Client Component for course list
│   │   │   ├── create-course-form.tsx    # Client Component for course creation
│   │   │   ├── delete-course-dialog.tsx  # Client Component for deletion
│   │   │   └── edit-course-form.tsx      # Client Component for course editing
│   │   ├── [id]/
│   │   │   └── page.tsx  # Dynamic Server Component with SSR
│   │   └── create/
│   │       └── page.tsx  # Server Component create course page
│   ├── instructors/
│   │   ├── page.tsx      # Server Component instructor list with SSR
│   │   ├── (components)/ # Page-specific components (route group)
│   │   │   ├── instructor-filter.tsx  # Client Component for filtering
│   │   │   ├── instructor-form.tsx    # Client Component for CRUD operations
│   │   │   └── instructor-list.tsx    # Client Component for instructor list
│   │   ├── [id]/
│   │   │   ├── page.tsx      # Dynamic Server Component with SSR
│   │   │   └── not-found.tsx # 404 for missing instructors
│   │   └── create/
│   │       └── page.tsx  # Server Component create instructor page
│   └── welcome/
│       └── page.tsx      # Server Component welcome dashboard
├── api/                   # API routes and proxy
│   └── proxy/
│       └── [...path]/
│           └── route.ts  # Server-side proxy route for secure API calls
├── login/
│   ├── page.tsx          # Server Component login page
│   └── (components)/
│       └── login-form.tsx # Client Component login form
├── globals.css
├── layout.tsx            # Root Server Component layout with providers
└── page.tsx             # Home page Server Component (redirects to welcome)

components/
├── ui/                   # Shadcn UI components (Server Components when possible)
│   ├── alert-dialog.tsx  # Client Component (interactive)
│   ├── alert.tsx         # Server Component by default
│   ├── button.tsx        # Server Component by default
│   ├── card.tsx          # Server Component by default
│   ├── combobox.tsx      # Client Component (interactive)
│   ├── command.tsx       # Client Component (interactive)
│   ├── dialog.tsx        # Client Component (interactive)
│   ├── error-display.tsx # Error display component
│   ├── form.tsx          # Client Component (interactive)
│   ├── input.tsx         # Client Component (interactive)
│   ├── label.tsx         # Server Component by default
│   ├── pagination.tsx    # Client Component (interactive)
│   ├── popover.tsx       # Client Component (interactive)
│   ├── radio-group.tsx   # Client Component (interactive)
│   ├── select.tsx        # Client Component (interactive)
│   ├── separator.tsx     # Server Component by default
│   ├── skeleton.tsx      # Server Component loading states
│   ├── sonner.tsx        # Client Component (toast notifications)
│   ├── table.tsx         # Server Component by default
│   └── textarea.tsx      # Client Component (interactive)
├── server/               # Server-only components (shared across pages)
│   └── server-welcome-content.tsx # Server Component for welcome content
├── client/               # Client-only components (shared across pages)
│   ├── client-welcome-wrapper.tsx # Client wrapper for welcome
│   ├── header.tsx                 # Client Component header with interactions
│   ├── protected-route.tsx        # Client Component route protection
│   ├── sidebar.tsx                # Client Component navigation sidebar
│   └── token-monitor.tsx          # Client Component auth monitoring
├── features/             # Feature-specific components (currently empty)
└── forms/                # Form compositions (currently empty)

# Page-specific components use (components) folders:
# app/(dashboard)/instructors/(components)/ - instructor-list.tsx, instructor-filter.tsx, instructor-form.tsx
# app/(dashboard)/courses/(components)/ - course-grid.tsx, courses-list.tsx, create-course-form.tsx, 
#                                          delete-course-dialog.tsx, edit-course-form.tsx, course-filter.tsx
# app/(dashboard)/bookings/(components)/ - BookingTable.tsx
# app/(dashboard)/contact/(components)/ - ContactUsTable.tsx
# app/login/(components)/ - login-form.tsx
# These are co-located with their pages and not shared globally

lib/
├── server/             # Server-only utilities
│   ├── env.ts          # Server-only environment validation (API_HOST, API_KEY)
│   └── server-auth.ts  # Server-side authentication utilities
├── client/             # Client-only utilities
│   └── token-storage.ts # Client-side token storage
└── shared/             # Shared utilities (isomorphic)
    ├── utils.ts        # General utilities (cn helper, etc.)
    ├── validations.ts  # Zod schemas for forms
    ├── constants.ts    # App constants (API_ENDPOINTS, AUTH_CONFIG)
    └── env.ts          # Public environment validation (NEXT_PUBLIC_API_URL)

hooks/                 # Client-side hooks only
└── use-auth.tsx      # Authentication context and hooks

types/                 # Shared exported types only
├── api.ts           # Shared API type definitions exported across modules
├── auth.ts          # Shared authentication types exported across modules
├── course.ts        # Course-related types (Course, CourseCategory)
├── instructor.ts    # Instructor-related types (Instructor, InstructorImage)
├── booking.ts       # Booking-related types
├── contact.ts       # Contact/inquiry-related types
└── global.ts        # Global type definitions (DrivingMode, etc.)
                     # Note: Local types should remain in their respective files

services/
├── server/          # Server-side services (SSR data fetching)
│   ├── course-service.ts      # Server-side course operations with SSR
│   ├── instructor-service.ts  # Server-side instructor operations (SSR with cookies)
│   ├── booking-service.ts     # Server-side booking operations with SSR
│   └── contact-service.ts     # Server-side contact/inquiry operations with SSR
├── client/          # Client-side services (browser operations)
│   ├── api-client.ts          # HTTP client with proxy integration
│   ├── instructor-service.ts  # Client-side instructor CRUD operations
│   ├── course-service.ts      # Client-side course CRUD operations
│   ├── booking-service.ts     # Client-side booking operations
│   └── contact-service.ts     # Client-side contact/inquiry operations
└── shared/          # Shared services (isomorphic)
    └── auth-service.ts        # Authentication service logic

providers/           # React context providers
└── client-providers.tsx      # Auth and other client providers
```

### Type Organization Strategy

**CRITICAL**: Organize types based on their usage scope and reusability:

#### Shared Exported Types (types/ folder)
Types that are **exported and used across multiple modules** must be placed in the `types/` folder:

```typescript
// types/auth.ts - Shared authentication types
export interface User {
  id: string;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  username: string;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

// types/api.ts - Shared API types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// types/user.ts - Shared user-related types
export interface UserProfile extends User {
  avatar?: string;
  bio?: string;
  preferences: UserPreferences;
}

export interface UserPreferences {
  theme: 'light' | 'dark' | 'system';
  language: string;
  notifications: boolean;
}
```

#### Local Types (within component/service files)
Types that are **only used within a single file or closely related files** should remain local:

```typescript
// components/UserCard.tsx - Local component types
interface UserCardProps {
  user: User; // User comes from types/user.ts
  onEdit?: (user: User) => void;
  className?: string;
}

interface CardState {
  isHovered: boolean;
  isLoading: boolean;
}

// services/server/user-service.ts - Local service types
interface DatabaseUser {
  user_id: string;
  user_name: string;
  email_address: string;
  created_at: string;
  updated_at: string;
}

interface UserQueryFilters {
  status?: 'active' | 'inactive';
  createdAfter?: Date;
  searchTerm?: string;
}

// hooks/use-auth.tsx - Local hook types
interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;
}

interface AuthActions {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshToken: () => Promise<void>;
}
```

#### Type Organization Guidelines

1. **Export Rule**: If a type is imported by 2+ different modules → move to `types/` folder
2. **Reusability**: Common data structures (User, API responses, etc.) → `types/` folder
3. **Component Props**: Usually stay local unless shared across multiple components
4. **Service Interfaces**: Internal service types stay local, public contracts go to `types/`
5. **Hook Types**: Internal state types stay local, return types may go to `types/` if reused

```typescript
// ✅ CORRECT: Shared type in types/ folder
// types/instructor.ts
export interface Instructor {
  id: string;
  name: string;
  email: string;
  drivingMode: 'manual' | 'automatic';
  description: string;
  link: string;
  image: {
    image: string;
  };
  noOfBookings: number;
}

// app/(dashboard)/instructors/page.tsx
import { Instructor } from '@/types/instructor';

// services/server/instructor-service.ts
import { Instructor } from '@/types/instructor';

// ❌ INCORRECT: Local type that should stay local
// types/instructor-card-props.ts - Don't create this!
export interface InstructorCardProps {
  instructor: Instructor;
  onEdit: () => void;
}

// ✅ CORRECT: Local component props
// app/(dashboard)/instructors/(components)/instructor-list.tsx
import { Instructor } from '@/types/instructor';

interface InstructorCardProps { // Local to this component
  instructor: Instructor;
  onDelete: (instructorId: string) => void;
  className?: string;
}
```

### SSR Data Fetching Patterns

#### 1. Server Component Data Fetching (Preferred)
```typescript
// Server Component with direct API access via proxy
import React from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { instructorService } from '@/services/server/instructor-service';

// This runs on the server, providing SEO and performance benefits
async function InstructorDashboard() {
  // Direct server-side data fetching with authentication
  const instructors = await instructorService.getAllInstructors();
  
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Total Instructors</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{instructors.length}</p>
        </CardContent>
      </Card>
    </div>
  );
}
```

#### 2. Static Generation with ISR
```typescript
import React from 'react';

import { Card } from '@/components/ui/card';
import { courseService } from '@/services/server/course-service';

// Static generation with Incremental Static Regeneration
export const revalidate = 3600; // Revalidate every hour

async function CoursePage({ params }: { params: { id: string } }) {
  const course = await courseService.getCourseById(params.id);
  
  return (
    <article>
      <h1>{course.title}</h1>
      <p>{course.description}</p>
    </article>
  );
}

// Generate static paths at build time
export async function generateStaticParams() {
  const courses = await courseService.getAllCourses();
  
  return courses.map((course) => ({
    id: course.id,
  }));
}
```

### 2. Component Architecture with SSR Focus

#### Container/Presenter Pattern with SSR

**Prioritize Server Components for data fetching and Client Components only for interactivity:**

```typescript
// Server Component (Container) - Data fetching with SSR
import React, { Suspense } from 'react';

import { Card } from '@/components/ui/card';
import { InstructorListView } from '@/components/server/InstructorListView';
import { InstructorListSkeleton } from '@/components/ui/InstructorListSkeleton';
import { instructorService } from '@/services/server/instructor-service';

async function InstructorManagementContainer() {
  const instructors = await instructorService.getAllInstructors();
  
  return (
    <div className="space-y-6">
      <Card className="p-6">
        <h2 className="text-2xl font-bold">Instructor Management</h2>
        <p>Total instructors: {instructors.length}</p>
      </Card>
      
      <Suspense fallback={<InstructorListSkeleton />}>
        <InstructorListView instructors={instructors} />
      </Suspense>
    </div>
  );
}

// Server Component (Presenter) - Pure UI rendering
import React from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Instructor } from '@/types/instructor';

function InstructorListView({ instructors }: { instructors: Instructor[] }) {
  return (
    <div className="grid gap-4">
      {instructors.map(instructor => (
        <Card key={instructor.id}>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              {instructor.name}
              <Badge variant={instructor.status === 'active' ? 'default' : 'secondary'}>
                {instructor.status}
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{instructor.email}</p>
            <p className="text-sm">Mode: {instructor.drivingMode}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// Client Component - Only for interactive features
'use client';

import React, { useState } from 'react';

import { Button } from '@/components/ui/button';
import { useUserActions } from '@/hooks/use-user-actions';

function UserActions({ userId }: { userId: string }) {
  const [isLoading, setIsLoading] = useState(false);
  const { updateUser, deleteUser } = useUserActions();
  
  const handleUpdate = async () => {
    setIsLoading(true);
    try {
      await updateUser(userId);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="flex gap-2">
      <Button onClick={handleUpdate} disabled={isLoading}>
        Update
      </Button>
      <Button variant="destructive" onClick={() => deleteUser(userId)}>
        Delete
      </Button>
    </div>
  );
}

// Composed Page - Server Component with Client interactivity
import React from 'react';

import { UserActions } from '@/components/client/UserActions';

async function UserPage({ params }: { params: { id: string } }) {
  const user = await userService.getUser(params.id); // SSR data fetching
  
  return (
    <div>
      <div className="mb-6">
        <h1 className="text-3xl font-bold">{user.name}</h1>
        <p className="text-muted-foreground">{user.email}</p>
      </div>
      
      {/* Client Component for interactivity */}
      <UserActions userId={user.id} />
    </div>
  );
}
```

## Security Best Practices with SSR

### 1. Server-Side Proxy Architecture

**This project implements a secure proxy pattern to protect API secrets:**

```typescript
// app/api/proxy/[...path]/route.ts - Server-side proxy route
import { serverEnv } from "@/lib/server/env";

async function handle(req: Request, path: string[]) {
  const { API_HOST, API_KEY } = serverEnv;
  
  if (!API_KEY) {
    console.warn('API_KEY not configured - requests may fail');
    return new Response('API configuration error', { status: 500 });
  }
  
  // Build upstream URL
  const pathString = path.join('/');
  const url = `${API_HOST}/${pathString}`;
  
  // Forward request with injected API key
  const response = await fetch(url, {
    method: req.method,
    headers: {
      ...Object.fromEntries(req.headers.entries()),
      'x-api-key': API_KEY, // Inject secret server-side
    },
    body: req.body,
    duplex: 'half' as const,
  });
  
  return new Response(response.body, {
    status: response.status,
    headers: response.headers,
  });
}

// Client-side API client (no secrets exposed)
import { env } from '@/lib/shared/env';

class ApiClient {
  private baseURL: string;

  constructor() {
    // Always call the local proxy route; secrets are injected server-side
    this.baseURL = env.NEXT_PUBLIC_API_URL; // "/api/proxy"
  }

  async request(endpoint: string, options: RequestInit = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    // Only send authorization token, no API key
    const config: RequestInit = {
      headers: {
        "Content-Type": "application/json",
        ...(accessToken && { Authorization: `Bearer ${accessToken}` }),
        ...options.headers,
      },
      ...options,
    };

    return fetch(url, config);
  }
}
```

### 2. Environment Variable Security

**Separate public and server-only environment variables:**

```typescript
// lib/shared/env.ts - Public environment variables
import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().min(1, "API URL is required"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
});

function getPublicEnv() {
  try {
    return publicEnvSchema.parse({
      NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
      NODE_ENV: process.env.NODE_ENV,
    });
  } catch (error) {
    console.error("Environment configuration error:", error);
    // Fallback for development
    return {
      NEXT_PUBLIC_API_URL: "https://your-api-domain.com",
      NODE_ENV: "development" as const,
    };
  }
}

export const env = getPublicEnv();

// lib/server/env.ts - Server-only environment variables
import { z } from "zod";

const serverEnvSchema = z.object({
  API_HOST: z.string().url("Invalid API host URL"),
  API_KEY: z.string().min(1, "API key is required"),
});

export function getServerEnv() {
  return serverEnvSchema.parse({
    API_HOST: process.env.API_HOST,
    API_KEY: process.env.API_KEY,
  });
}

export const serverEnv = getServerEnv();

// .env.local configuration
NEXT_PUBLIC_API_URL=/api/proxy  # Public - points to proxy
API_HOST=https://your-api.com   # Server-only - actual API host
API_KEY=your-secret-key         # Server-only - never exposed to client
```

### 3. API Proxy Architecture & Security

**CRITICAL: This project uses an API proxy pattern to keep server secrets secure:**

#### Server-Side API Proxy Route

The proxy route handles all external API communication with server-only secrets:

```typescript
// app/api/proxy/[...path]/route.ts - Secure API proxy
import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { API_HOST, API_KEY } from "@/lib/server/env";

async function handleRequest(
  request: NextRequest,
  { params }: { params: Promise<{ path: string[] }> }
) {
  try {
    const { path } = await params;
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    // Build target API URL with server-only API_HOST
    const targetUrl = `${API_HOST}/${path.join("/")}`;

    // Forward request body and search params
    const body = request.method !== "GET" ? await request.text() : undefined;
    const url = new URL(targetUrl);
    request.nextUrl.searchParams.forEach((value, key) => {
      url.searchParams.append(key, value);
    });

    // Inject server-only API_KEY and forward user token
    const headers: HeadersInit = {
      "Content-Type": request.headers.get("content-type") || "application/json",
      "x-api-key": API_KEY, // Server secret - never exposed to client
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    // Forward request to external API
    const response = await fetch(url.toString(), {
      method: request.method,
      headers,
      body,
    });

    return new NextResponse(await response.text(), {
      status: response.status,
      statusText: response.statusText,
      headers: {
        "Content-Type": response.headers.get("content-type") || "application/json",
      },
    });
  } catch (error) {
    console.error("Proxy request failed:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// Export all HTTP methods
export const GET = handleRequest;
export const POST = handleRequest;
export const PUT = handleRequest;
export const PATCH = handleRequest;
export const DELETE = handleRequest;
```

#### Environment Variable Security

Server secrets are kept separate from public configuration:

```typescript
// lib/server/env.ts - Server-only secrets
import { z } from "zod";

const serverEnvSchema = z.object({
  API_HOST: z.string().url(),
  API_KEY: z.string().min(1),
});

const serverEnv = serverEnvSchema.parse({
  API_HOST: process.env.API_HOST,
  API_KEY: process.env.API_KEY,
});

export const { API_HOST, API_KEY } = serverEnv;

// lib/shared/env.ts - Public configuration
import { z } from "zod";

const publicEnvSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().startsWith("/"),
});

const publicEnv = publicEnvSchema.parse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
});

export const { NEXT_PUBLIC_API_URL } = publicEnv;
```

#### Client-Side API Client

Client components use the proxy for all API calls:

```typescript
// services/client/api-client.ts - Uses proxy, no secrets
import { NEXT_PUBLIC_API_URL } from "@/lib/shared/env";

class ApiClient {
  private baseURL = NEXT_PUBLIC_API_URL; // Points to /api/proxy

  async get<T>(endpoint: string): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      credentials: "include", // Include cookies for authentication
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseURL}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  }

  async delete(endpoint: string, params?: Record<string, string>): Promise<void> {
    const url = new URL(`${this.baseURL}${endpoint}`);
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        url.searchParams.append(key, value);
      });
    }

    const response = await fetch(url.toString(), {
      method: "DELETE",
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Delete failed: ${response.status}`);
    }
  }
}

export const apiClient = new ApiClient();
```

#### Authentication Flow

Cookie-based authentication with secure server-side validation:

```typescript
// hooks/use-auth.tsx - Client-side auth hook
'use client';

import { createContext, useContext, useEffect, useState } from 'react';

interface AuthContextType {
  user: User | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  const login = async (credentials: LoginCredentials) => {
    // Login through proxy - sets httpOnly cookies
    const response = await apiClient.post('/auth/login', credentials);
    setUser(response.user);
  };

  const logout = async () => {
    await apiClient.post('/auth/logout', {});
    setUser(null);
  };

  useEffect(() => {
    // Check auth status on mount
    const checkAuth = async () => {
      try {
        const userData = await apiClient.get('/auth/me');
        setUser(userData);
      } catch (error) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
```

#### Security Benefits

1. **API Secrets Protection**: API_KEY never exposed to client bundles
2. **Cookie Security**: httpOnly cookies prevent XSS token theft
3. **Request Validation**: Server validates all outgoing API requests
4. **Type Safety**: Proxy maintains type safety across client/server boundary
5. **Error Handling**: Centralized error handling and logging

### Service Architecture Patterns

**CRITICAL: This project implements a dual service architecture for proper Server/Client component separation:**

#### Server-Side Services (SSR Data Fetching)

Server-side services handle SSR data fetching with authentication cookies:

```typescript
// services/server/instructor-service.ts - Server-only with cookies
import { cookies, headers } from "next/headers";
import { API_ENDPOINTS } from "@/lib/shared/constants";

export const instructorService = {
  async getAllInstructors(): Promise<Instructor[]> {
    const cookieStore = await cookies();
    const token = cookieStore.get("access_token")?.value;

    // Build absolute URL for server-side fetch
    const hdrs = await headers();
    const host = hdrs.get("x-forwarded-host") ?? hdrs.get("host");
    const proto = hdrs.get("x-forwarded-proto") ?? "http";
    const origin = `${proto}://${host}`;
    const url = `${origin}${process.env.NEXT_PUBLIC_API_URL}${API_ENDPOINTS.INSTRUCTORS}`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      cache: "no-store",
    });

    if (!res.ok) {
      throw new Error(`Request failed with status ${res.status}`);
    }

    return (await res.json()) as Instructor[];
  },
};

// Usage in Server Components (SSR pages)
// app/(dashboard)/instructors/page.tsx
import { instructorService } from "@/services/server/instructor-service";

export const dynamic = 'force-dynamic'; // Required for cookie usage

export default async function InstructorsPage() {
  const instructors = await instructorService.getAllInstructors();
  
  return (
    <div>
      <InstructorList initialInstructors={instructors} />
    </div>
  );
}
```

#### Client-Side Services (Interactive Operations)

Client-side services handle CRUD operations from Client Components:

```typescript
// services/client/instructor-service.ts - Client-safe operations
import { apiClient } from '@/services/client/api-client';
import { API_ENDPOINTS } from '@/lib/shared/constants';

export const instructorService = {
  async getAllInstructors(): Promise<Instructor[]> {
    // Client-side fetch through proxy
    return await apiClient.get<Instructor[]>(API_ENDPOINTS.INSTRUCTORS);
  },

  async createInstructor(data: CreateInstructorFormData): Promise<Instructor> {
    const formData = new FormData();
    formData.append('name', data.name);
    formData.append('drivingMode', data.drivingMode);
    // ... other fields

    return await apiClient.uploadFormData<Instructor>(
      API_ENDPOINTS.CREATE_INSTRUCTOR,
      formData
    );
  },

  async deleteInstructor(id: string): Promise<void> {
    await apiClient.delete(API_ENDPOINTS.DELETE_INSTRUCTOR, { id });
  },
};

// Usage in Client Components (interactive features)
// app/(dashboard)/instructors/(components)/instructor-list.tsx
'use client';

import { instructorService } from "@/services/client/instructor-service";

export function InstructorList({ initialInstructors }: InstructorListProps) {
  const handleDelete = async (instructorId: string) => {
    await instructorService.deleteInstructor(instructorId);
    // Update local state
  };
  
  return (
    <div>
      {/* Render instructors with delete functionality */}
    </div>
  );
}
```

#### Service Architecture Guidelines

1. **Server Services**: Use for SSR data fetching in Server Components
   - Import `cookies` and `headers` from `next/headers`
   - Build absolute URLs for server-side fetch
   - Handle authentication via cookies
   - Mark pages as `export const dynamic = 'force-dynamic'`

2. **Client Services**: Use for interactive operations in Client Components
   - Use `apiClient` for proxy-based requests
   - Handle browser-side authentication tokens
   - No server-only imports (no `next/headers`)
   - Safe for client-side usage

3. **Shared Services**: Use for isomorphic operations
   - No server-only or client-only dependencies
   - Can be used in both environments
   - Example: authentication logic, validation utilities

**Why This Architecture?**
- **Security**: Server services keep API secrets secure
- **Performance**: SSR provides faster initial page loads
- **Type Safety**: Prevents server-only imports in client bundles
- **Maintainability**: Clear separation of concerns

**Always validate on the server for security, use client validation for UX:**

```typescript
// Server Action with validation (SSR approach)
import { revalidatePath } from 'next/cache';

import { z } from 'zod';

import { userService } from '@/services/server/user-service';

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

## Performance Optimization with SSR Focus

### 1. SSR-First Performance Strategy

**Prioritize Server-Side Rendering for optimal performance and SEO:**

```typescript
// ✅ BEST: Static Site Generation for maximum performance
import React from 'react';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { courseService } from '@/services/server/course-service';

// Static generation with revalidation
export const revalidate = 3600; // Revalidate every hour

async function CoursesPage() {
  const courses = await courseService.getAllCourses();
  
  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {courses.map(course => (
        <Card key={course.id}>
          <CardHeader>
            <CardTitle>{course.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p>{course.description}</p>
            <p className="text-sm text-muted-foreground">
              Duration: {course.duration} hours
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// ✅ GOOD: Server Component with streaming
import React, { Suspense } from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { InstructorList } from '@/components/server/InstructorList';

async function InstructorsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Instructors</h1>
      
      <Suspense fallback={<InstructorListSkeleton />}>
        <InstructorList />
      </Suspense>
    </div>
  );
}
}

const InstructorListSkeleton = () => (
  <div className="space-y-4">
    {Array.from({ length: 6 }).map((_, i) => (
      <Skeleton key={i} className="h-32 w-full" />
    ))}
  </div>
);

// ❌ AVOID: Client-side data fetching when SSR is possible
'use client';

import React, { useState, useEffect } from 'react';

import { userService } from '@/services/client/user-service';

function ClientUsersPage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Client-side fetching - slower, worse SEO
    userService.getUsers().then(setUsers).finally(() => setLoading(false));
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return <div>{/* render users */}</div>;
}
```

### 2. Code Splitting & Lazy Loading with SSR

```typescript
// Smart code splitting for Client Components only
import React, { Suspense, lazy } from 'react';

import { Skeleton } from '@/components/ui/skeleton';

// Lazy load only interactive Client Components
const InteractiveDashboard = lazy(() => import('@/components/client/InteractiveDashboard'));
const ChatWidget = lazy(() => import('@/components/client/ChatWidget'));

// Server Component with selective lazy loading
async function DashboardPage() {
  const dashboardData = await getDashboardData(); // SSR data fetching
  
  return (
    <div className="space-y-6">
      {/* Server-rendered content first */}
      <div className="grid gap-6 md:grid-cols-3">
        {dashboardData.stats.map(stat => (
          <Card key={stat.id}>
            <CardContent>
              <h3>{stat.title}</h3>
              <p className="text-3xl font-bold">{stat.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Lazy load interactive components */}
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <InteractiveDashboard data={dashboardData.charts} />
      </Suspense>
      
      <Suspense fallback={<div>Loading chat...</div>}>
        <ChatWidget />
      </Suspense>
    </div>
  );
}
```

### 3. SSR-Optimized Memoization Strategies

```typescript
// Server Component memoization with React cache
import React from 'react';
import { cache } from 'react';

import { Card } from '@/components/ui/card';
import { userService } from '@/services/server/user-service';

// Cache expensive server-side operations
const getCachedUsers = cache(async () => {
  return await userService.getAllUsers();
});

const getCachedUserStats = cache(async (userId: string) => {
  return await userService.getUserStats(userId);
});

// Server Component with caching
async function UserDashboard({ userId }: { userId: string }) {
  // These calls are cached within the request
  const [users, userStats] = await Promise.all([
    getCachedUsers(),
    getCachedUserStats(userId),
  ]);
  
  return (
    <div className="grid gap-6 md:grid-cols-2">
      <Card>
        <h3>Total Users: {users.length}</h3>
      </Card>
      <Card>
        <h3>User Score: {userStats.score}</h3>
      </Card>
    </div>
  );
}

// Client Component memoization (when necessary)
'use client';

import React, { useMemo, useCallback } from 'react';

import { Button } from '@/components/ui/button';

const ExpensiveClientComponent = React.memo(({ data, onAction }: Props) => {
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
    <div className="space-y-4">
      {processedData.map(item => (
        <Card key={item.id}>
          <CardContent>
            <p>{item.name}</p>
            <Button onClick={() => memoizedCallback(item.id)}>
              Action
            </Button>
          </CardContent>
        </Card>
      ))}
    </div>
  );
});
```

### 4. SSR-Optimized Image Loading

```typescript
// Server Component with optimized images
import React from 'react';
import Image from 'next/image';

import { Card, CardContent } from '@/components/ui/card';

// Server Component - images are optimized during SSR
async function ProductGallery({ productId }: { productId: string }) {
  const product = await getProduct(productId); // SSR data fetching
  
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Card>
        <CardContent className="p-0">
          <Image
            src={product.mainImage}
            alt={product.name}
            width={800}
            height={600}
            placeholder="blur"
            blurDataURL={product.blurDataURL}
            priority // Above-the-fold image
            className="object-cover rounded-lg"
          />
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-2 gap-2">
        {product.thumbnails.map((thumb, index) => (
          <Image
            key={thumb.id}
            src={thumb.url}
            alt={`${product.name} thumbnail ${index + 1}`}
            width={400}
            height={300}
            placeholder="blur"
            blurDataURL={thumb.blurDataURL}
            loading="lazy" // Below-the-fold images
            className="object-cover rounded"
          />
        ))}
      </div>
    </div>
  );
}

// Static image optimization for better performance
const StaticImageCard = ({ title, imagePath }: { title: string; imagePath: string }) => {
  return (
    <Card>
      <CardContent className="p-0">
        <Image
          src={imagePath}
          alt={title}
          width={600}
          height={400}
          placeholder="blur"
          // Use static imports for blur data URLs
          blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD..."
          className="object-cover w-full h-48"
        />
        <div className="p-4">
          <h3 className="font-semibold">{title}</h3>
        </div>
      </CardContent>
    </Card>
  );
};
```

### 5. Bundle Analysis & Optimization with SSR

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

### 1. Pre-Development Analysis (MANDATORY)

**CRITICAL: Always analyze existing codebase before starting any development work.**

#### Before Creating Any New Code:

```bash
# Step 1: Search for existing implementations
grep -r "similar-functionality" . --include="*.ts" --include="*.tsx"
find . -name "*component-name*" -type f

# Step 2: Check for existing types
grep -r "interface.*TypeName" types/
grep -r "type.*TypeName" . --include="*.ts"

# Step 3: Analyze existing patterns
ls -la components/ui/        # Check available UI components
ls -la services/            # Check service organization
ls -la hooks/              # Check existing hooks
```

#### Development Decision Tree:

1. **Does similar functionality exist?**
   - ✅ YES → Extend/modify existing code
   - ❌ NO → Proceed to create new, following patterns

2. **Are there reusable components?**
   - ✅ YES → Compose using existing components
   - ❌ NO → Create new component following established patterns

3. **Do types already exist?**
   - ✅ YES → Use existing types from `types/` folder
   - ❌ NO → Create in appropriate location (shared vs local)

#### Example Analysis Process:

```typescript
// ❌ WRONG: Creating without analysis
const UserProfile = () => {
  // Creating from scratch without checking existing code
};

// ✅ CORRECT: After codebase analysis
// 1. Found existing UserCard in components/server/
// 2. Found User type in types/auth.ts
// 3. Found similar patterns in components/client/header.tsx

import React from 'react';

import { UserCard } from '@/components/server/UserCard';
import type { User } from '@/types/auth';

const UserProfile = ({ user }: { user: User }) => {
  // Reusing existing UserCard component and User type
  return <UserCard user={user} variant="profile" />;
};
```

### 2. Code Organization Standards

**CRITICAL: Import Statement Organization**

Every file must follow the exact import order:

```typescript
// ✅ CORRECT: Example of properly organized imports
import React, { useState, useEffect, useCallback } from 'react';
import { NextRequest, NextResponse } from 'next/server';
import { redirect } from 'next/navigation';

import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';

import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';

import { UserCard } from '../components/UserCard';
import { formatDate } from '../utils/date-utils';
```

**ESLint Configuration for Import Order:**

```javascript
// eslint.config.mjs
export default [
  {
    rules: {
      'import/order': [
        'error',
        {
          groups: [
            ['builtin', 'external'],
            ['internal'],
            ['parent', 'sibling', 'index'],
          ],
          pathGroups: [
            {
              pattern: 'react',
              group: 'external',
              position: 'before',
            },
            {
              pattern: 'next/**',
              group: 'external',
              position: 'before',
            },
            {
              pattern: '@/**',
              group: 'internal',
              position: 'before',
            },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
          alphabetize: {
            order: 'asc',
            caseInsensitive: true,
          },
        },
      ],
    },
  },
];
```

### 2. SSR Development Checklist

**Before Starting Any Component:**
- [ ] **ANALYZE EXISTING CODEBASE FIRST** - Search for similar components/functionality
- [ ] Check if the component already exists in `components/` directory
- [ ] Review existing Server/Client component patterns
- [ ] Determine if this should be a Server or Client Component
- [ ] Prefer Server Components unless interactivity is required
- [ ] Plan data fetching strategy (SSR, SSG, or client-side)
- [ ] Check for existing types in `types/` folder
- [ ] Organize imports according to the standard order

**During Development:**
- [ ] Use Server Components for data fetching and static content
- [ ] Use Client Components only for interactive features
- [ ] Reuse existing UI components from `components/ui/`
- [ ] Follow established patterns from similar components
- [ ] Implement proper loading states with Suspense
- [ ] Ensure proper error boundaries
- [ ] Test SSR rendering works correctly

**After Development:**
- [ ] Verify no code duplication was introduced
- [ ] Ensure new code follows existing patterns
- [ ] Check if any existing code can be refactored to use new shared functionality

### 3. Git Workflow

- Use conventional commits: `feat:`, `fix:`, `docs:`, `style:`, `refactor:`, `test:`
- Create feature branches from `develop`
- Require PR reviews before merging
- Use semantic versioning for releases

### 4. Code Review Guidelines

- **Codebase Analysis**: Verify developer checked existing code before creating new
- **Code Reuse**: Ensure no functionality duplication exists in the codebase
- **Pattern Consistency**: Confirm new code follows established patterns
- **Import Order**: Verify imports follow the required 4-group structure
- **SSR Compliance**: Ensure Server Components are used when possible
- **Type Organization**: Check types are in correct locations (shared vs local)
- Review for SOLID principles adherence
- Check for security vulnerabilities
- Verify performance implications with SSR considerations
- Ensure test coverage
- Validate accessibility compliance

### 5. Documentation Requirements

- Document all public APIs
- Maintain README with setup instructions
- Create architectural decision records (ADRs)
- Document deployment procedures
- Include SSR considerations in all component documentation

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

Following these instructions will ensure you build high-quality, secure, performant, and maintainable Next.js applications with optimal SSR implementation. Always prioritize:

1. **Import Organization** - Follow the mandatory 4-group import structure (React/Next → Third-party → @/ aliases → Relative)
2. **SSR-First Development** - Use Server Components by default, Client Components only when necessary
3. **Security first** - Validate inputs on server, sanitize outputs, protect against vulnerabilities
4. **Performance with SSR** - Leverage static generation, streaming, and server-side caching
5. **Maintainability** - Write clean, readable code following SOLID principles
6. **Scalability** - Design for growth using SSR-optimized architecture patterns
7. **Production readiness** - Implement monitoring, logging, error handling, and testing with SSR considerations
8. **Shadcn UI components** - Prefer Shadcn UI over custom implementations for consistency and accessibility
9. **Attractive UI/UX** - Create engaging, modern interfaces with smooth interactions
10. **Responsive design** - Ensure optimal experience across all devices and screen sizes
11. **Accessibility** - Build inclusive applications that work for everyone

### Design & Development Checklist

#### Before Starting Development:
- [ ] Configure ESLint for import ordering enforcement (already configured)
- [ ] Install and configure Shadcn UI (`npx shadcn@latest init`)
- [ ] Add essential Shadcn components (already installed: button, card, input, form, etc.)
- [ ] Plan SSR vs Client Component architecture
- [ ] Define design system tokens extending Shadcn's CSS variables
- [ ] Plan responsive breakpoints and layouts (Tailwind configured with 4.x)
- [ ] Set up accessibility testing tools

#### During Development:
- [ ] **CRITICAL**: Follow 4-group import organization in every file
- [ ] Use Server Components by default, Client Components only when interactivity is needed
- [ ] Implement proper SSR data fetching patterns
- [ ] Use Shadcn UI components as the foundation for all UI elements
- [ ] Follow mobile-first responsive approach with Shadcn's responsive utilities
- [ ] Implement proper loading states using Shadcn Skeleton components with Suspense
- [ ] Use Shadcn Form components with Server Actions when possible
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

### SSR Development Priority

1. **Server Components First**: Use Server Components for all data fetching and static content
2. **Client Components Sparingly**: Only use 'use client' for actual interactivity (forms, state, events)
3. **Data Fetching Strategy**: SSG > SSR > Client-side (in order of preference)
4. **Performance Monitoring**: Always verify Core Web Vitals with SSR in mind
5. **SEO Optimization**: Leverage SSR for better search engine visibility

### Import Organization Enforcement

**ESLint Rule for Automatic Enforcement:**

```javascript
// .eslintrc.js
module.exports = {
  rules: {
    'import/order': [
      'error',
      {
        groups: [
          'builtin',
          'external', 
          'internal',
          ['parent', 'sibling', 'index']
        ],
        pathGroups: [
          {
            pattern: 'react',
            group: 'external',
            position: 'before',
          },
          {
            pattern: 'next/**',
            group: 'external', 
            position: 'before',
          },
          {
            pattern: '@/**',
            group: 'internal',
          },
        ],
        'newlines-between': 'always',
        alphabetize: { order: 'asc' },
      },
    ],
  },
};
```

### Shadcn UI Component Usage Priority

1. **Always use first**: Button, Card, Input, Form, Label, Alert, Skeleton
2. **For data display**: Table, Dialog, Combobox, Select
3. **For navigation**: Pagination
4. **For feedback**: Toast (Sonner), Alert Dialog
5. **For layout**: Separator, Popover
6. **For forms**: Radio Group, Textarea, Command

**Currently Installed Shadcn Components (components/ui/):**
- alert-dialog.tsx, alert.tsx, button.tsx, card.tsx
- combobox.tsx, command.tsx, dialog.tsx
- error-display.tsx (custom), form.tsx, input.tsx, label.tsx
- pagination.tsx, popover.tsx, radio-group.tsx, select.tsx
- separator.tsx, skeleton.tsx, sonner.tsx, table.tsx, textarea.tsx

**Project Dependencies (from package.json):**
- Next.js 15.4.4 with React 19.1.0
- Tailwind CSS 4.x with tw-animate-css
- Radix UI primitives (@radix-ui/react-*)
- React Hook Form with Zod validation (@hookform/resolvers, zod)
- Lucide React for icons
- TanStack React Table for data tables
- Sonner for toast notifications
- class-variance-authority for variant handling

### Final Development Principles

Remember: **Code is read more often than it's written, interfaces are used more often than they're built, and SSR provides the best foundation for performance and SEO.** 

**Key Mantras:**
- Import organization is non-negotiable (enforced via ESLint Flat Config)
- Server Components by default, Client Components by necessity
- SSR-first for better performance and user experience
- Shadcn UI for consistent, accessible interfaces
- Tailwind CSS 4.x for modern styling with PostCSS

**Technology Stack Summary:**
- **Framework**: Next.js 15.4.4 (App Router with React 19.1.0)
- **Styling**: Tailwind CSS 4.x + Shadcn UI + tw-animate-css
- **Forms**: React Hook Form + Zod validation
- **State**: React Context API (AuthProvider)
- **HTTP**: Custom API client with proxy pattern
- **Icons**: Lucide React
- **Tables**: TanStack React Table
- **Notifications**: Sonner (toast)
- **Type Safety**: TypeScript 5.x with strict mode

Write code that your future self and your team will thank you for, create interfaces that users will love to interact with, and build applications that perform exceptionally well from the first page load through SSR optimization.
