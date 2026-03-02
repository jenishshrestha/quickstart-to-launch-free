# Coding Agent Guidelines

> Comprehensive guide for AI coding agents working with this quickstart-free Next.js starter.

## Purpose

Use this document whenever generating or updating code in this repository. Mirror existing project conventions; do not invent new patterns without a strong reason.

---

## Technology Stack

You are an expert in:

- **TypeScript** – Strict typing, interfaces over type aliases
- **Node.js** – Server-side runtime (≥20)
- **Next.js App Router** – React Server Components, layouts, route handlers
- **React** – Functional components, hooks
- **Shadcn UI & Radix** – Accessible, composable primitives
- **Tailwind CSS** – Utility-first styling
- **next-safe-action** – Type-safe server calls
- **Better Auth** – Authentication with passkeys, magic links, organizations
- **Drizzle** – Database ORM
- **React Hook Form + Zod** – Forms and validation
- **TanStack Query** – Client-side data fetching and caching

---

## Architecture Overview

### Feature Driven Design Architecture

```
src/
├── app/              # Routes & Layouts (Next.js App Router)
├── features/         # Isolated Business Domains
│   ├── auth/         #   → Login, Signup, Forgot Password
│   ├── dashboard/    #   → Metrics, Recent Users
│   ├── settings/     #   → Profile, Appearance
│   └── users/        #   → CRUD, Data Table
├── shared/           # Global Shared Core
│   ├── components/   #   → UI (Shadcn), Layouts, Loaders
│   ├── lib/          #   → Auth, DB, Utils
│   ├── hooks/        #   → Shared React Hooks
│   ├── providers/    #   → Session, Theme, Query
│   └── stores/       #   → Zustand Global State
└── dal/              # Data Access Layer (DB Orchestration)
```

### Import Conventions

Use absolute path exports instead of deep relative imports:

```typescript
// ✅ Good
import { auth } from "@/shared/lib/auth";
import { db } from "@/shared/lib/db";
import { siteConfig } from "@/shared/config/site";
import { cn } from "@/shared/lib/utils";

// ❌ Bad
import { auth } from "../../../shared/lib/auth";
```

Use relative path exports if the import is within the same feature or shared:

```typescript
// ✅ Good (within src/features/auth)
import { loginSchema } from "./schemas";
import { AuthCard } from "../components/auth-card";

// ❌ Bad (within src/features/auth)
import { loginSchema } from "@/features/auth/schemas";
import { AuthCard } from "@/features/auth/components/auth-card";
```

### Path Aliases

Aliases are set inside `tsconfig.json`.

---

## Core Coding Principles

### TypeScript

- Write TypeScript everywhere; prefer interfaces over type aliases for object shapes
- Never use 'any' type; always use proper interfaces
- Use 'unknown' type instead of 'any' type if not possible
- Avoid enums; use maps/records or union literals instead
- Use functional components with TypeScript interfaces
- Export types alongside implementations when needed

```typescript
// ✅ Good
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: unknown;
}

const USER_ROLES = {
  ADMIN: "admin",
  USER: "user",
} as const;

export interface UserCardProps {
  user: UserProfile;
  role: (typeof USER_ROLES)[keyof typeof USER_ROLES];
}

export function UserCard({ user, role }: UserCardProps) {
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{role}</p>
    </div>
  );
}

// ❌ Bad
type User = { name: any };
enum Role { Admin, User }
const UserCard = (props: any) => { ... }
```

### Functions & Components

- **Named Functions**: Export React components as named functions; avoid default exports and classes.
- **Composition over Boolean Props**: Avoid adding many boolean props (e.g., `isLarge`, `hasIcon`). Use compound components or explicit variants instead.
- **Children over Render Props**: Favor `children` for composition instead of props that render components (e.g., `renderHeader`).
- **Ternary Conditionals**: Use ternary operators `{condition ? <Component /> : null}` instead of `{condition && <Component />}` to prevent accidental rendering of falsy values (like `0` or `false`).
- **React 19 Ref Pattern**: Pass `ref` as a standard prop; do not use `forwardRef`.
- **Pure Functions**: Declare pure, state-independent functions with the `function` keyword and extract them outside the component.
- **File Structure**:
  1. Main exported component
  2. Sub-components (private)
  3. Helpers and pure functions
  4. Interfaces and Types

```typescript
// ✅ Good
export interface UserCardProps {
  user: User;
  children?: React.ReactNode;
}

export function UserCard({ user, children }: UserCardProps) {
  const isVerified = user.status === "verified";

  return (
    <div className="card">
      <div className="header">
        {user.name}
        {isVerified ? <VerifiedBadge /> : null}
      </div>

      {children}
    </div>
  );
}

function formatStatus(status: string) {
  return status.toUpperCase();
}

// ❌ Bad
export default function Card(props: { isAdmin: boolean; showIcon: boolean }) {
  return (
    <div>
      {props.isAdmin && <AdminToolbox />}
      {props.showIcon && <Icon />}
    </div>
  );
}
```

### Naming Conventions

| Type                | Convention           | Example                       |
| ------------------- | -------------------- | ----------------------------- |
| Directories         | kebab-case           | `features/auth`, `shared/lib` |
| Components (File)   | kebab-case           | `login-form.tsx`, `user-card` |
| Components (Export) | PascalCase           | `LoginForm`, `UserCard`       |
| Variables/Functions | camelCase            | `isLoading`, `getUserSafe`    |
| Constants           | SCREAMING_SNAKE_CASE | `USER_ROLES`, `SITE_CONFIG`   |
| Types/Interfaces    | PascalCase           | `UserProps`, `UserProfile`    |
| Hooks               | camelCase (use\*)    | `useUsers`, `useSession`      |

#### File Suffixes

Use descriptive suffixes to indicate file purpose:

- `*.test.ts(x)` – Unit or component tests
- `*-action.ts` – Server Actions (`next-safe-action`)
- `*.schema.ts` – Zod validation schemas
- `*.styles.ts` – (Optional) Complex styled-components
- `*.config.ts` – Configuration files

#### Boolean & Event Naming

- **Booleans**: Always prefix with `is`, `has`, `can`, or `should` (e.g., `isPending`, `hasAuth`, `canSubmit`).
- **Event Handlers**:
  - Props: Use `on*` prefix (e.g., `onSuccess`, `onClose`).
  - Implementation: Use `handle*` prefix (e.g., `handleSubmit`, `handleSelect`).
- **Schemas**: Use `*Schema` suffix (e.g., `loginSchema`, `createUserSchema`).

---

### Server vs Client Components

- **Default to RSC**: Use React Server Components (RSC) by default. Only use `"use client"` for interactivity (hooks, event listeners) or browser APIs.
- **Client Component Size**: Keep client components at the "leaves" of the tree. Pass pre-fetched data from Server Components as props.
- **Streaming & Suspense**: Wrap slow server-side data fetches in `<Suspense />` to enable streaming and prevent blocking the entire page.

### Performance & Optimization

- **Eliminate Waterfalls**:
  - Use `Promise.all()` for independent server-side fetches.
  - Start promises early and await them late.
- **Bundle Optimization**:
  - **Avoid Barrel Imports**: Import components directly (e.g., `import { Button } from "@/shared/components/ui/button"`) to maximize tree-shaking.
  - **Dynamic Imports**: Use `next/dynamic` for heavy client components (e.g., Modals, Charts) not needed for the initial render.
- **Re-render Optimization**:
  - Prefer **Functional setState** (`setCount(c => c + 1)`) for stable callbacks.
  - Use **Primitives** in dependency arrays of `useEffect`, `useMemo`, and `useCallback`.
  - Use `useTransition` for non-urgent state updates to keep the UI responsive.

### Data Fetching & Error Handling

- **Deduplication**: Use `React.cache()` to deduplicate read queries within a single request.
- **Graceful Flow**: Use `notFound()` and `redirect()` for intentional flow control. Catch and handle errors at the boundary level rather than throwing raw errors globally.

```typescript
// ✅ Good: Parallel fetching + Suspense
export async function DashboardPage() {
  const statsPromise = getStatsAction(); // Start early
  const usersPromise = getUsersAction();

  return (
    <div>
      <Suspense fallback={<StatsSkeleton />}>
        <StatsView promise={statsPromise} />
      </Suspense>

      <Suspense fallback={<UsersSkeleton />}>
        <UsersList promise={usersPromise} />
      </Suspense>
    </div>
  );
}
```

---

## API & Data Layer

### Server Actions (next-safe-action)

- **Secure by Default**: Always use `authActionClient` for any operation that requires a user session.
- **Validation**: Enforce strict Zod schemas with descriptive error messages.
- **Thin Wrappers**: Actions should be thin wrappers that call into the **Data Access Layer (DAL)**.

```typescript
// ✅ Good: Server Action pattern
import { authActionClient } from "@/shared/lib/safe-action";
import { createUser } from "@/dal/users";

export const createUserAction = authActionClient
  .schema(createUserSchema)
  .action(async ({ parsedInput, ctx }) => {
    return await createUser(ctx.user.id, parsedInput);
  });
```

### Data Access Layer (DAL)

- **Orchestration**: All database interactions (Drizzle queries) must happen in `src/dal`.
- **Minimization**: Only return fields actually needed by the component to reduce serialization overhead.
- **Cache Persistence**: Use `React.cache()` for shared read logic.

```typescript
// src/dal/users.ts
import { db } from "@/shared/lib/db";
import { cache } from "react";

export const getUserSummary = cache(async (id: string) => {
  return await db.query.users.findFirst({
    where: (u, { eq }) => eq(u.id, id),
    columns: { id: true, name: true, image: true },
  });
});
```

---

## Authentication & Authorization

### Session Handling

- Use helpers from `@/shared/lib/auth` for session handling.
- **Server Component**: `auth.api.getSession({ headers })`
- **Client Component**: `authClient.useSession()`

```typescript
// Server Component
import { auth } from "@/shared/lib/auth";
import { headers } from "next/headers";

export default async function Page() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });
  // ...
}

// Client Component
("use client");
import { authClient } from "@/shared/lib/auth-client";

export function UserProfile() {
  const { data: session } = authClient.useSession();
  // ...
}
```

### Auth Flow Consistency

When updating auth flows, ensure:

- Auth configuration in `@/shared/lib/auth` stays consistent
- Session providers in `@/shared/providers` are updated if auth shape changes
- Protected routes and middleware remain in sync

---

## UI & Styling

### Component Library

- Use Shadcn UI components from `@/shared/components/ui`.
- Design primitives for maximum accessibility and composition.
- Import the `cn` helper from `@/shared/lib/utils`.

```typescript
import { Button } from "@/shared/components/ui/button";
import { cn } from "@/shared/lib/utils";

export function CustomButton({ className, ...props }: Props) {
  return (
    <Button
      className={cn("custom-logic", className)}
      {...props}
    />
  );
}
```

### Tailwind CSS

- Follow mobile-first responsive utility ordering
- Design tokens are defined in `globals.css`
- Use consistent spacing and color variables

```typescript
// Mobile-first responsive design
<div className="flex flex-col gap-4 md:flex-row md:gap-6 lg:gap-8">
  {/* Content */}
</div>
```

### Image Optimization

- Use `next/image` with explicit `width`/`height`
- Prefer WebP format when possible
- Implement lazy loading for non-critical visuals

```typescript
import Image from "next/image";

<Image
  src="/images/hero.webp"
  alt="Hero image"
  width={1200}
  height={630}
  priority={false}
  loading="lazy"
/>
```

---

## Forms & Validation

### Form Implementation

- Use `react-hook-form` for form state management
- Use `zod` for schema validation
- Reuse existing form abstractions before creating new ones

```typescript
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/shared/components/ui/form";

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email"),
});

type FormValues = z.infer<typeof formSchema>;

export function ContactForm() {
  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: "", email: "" },
  });

  const onSubmit = form.handleSubmit(async (values) => {
    // Handle submission
  });

  return (
    <Form {...form}>
      <form onSubmit={onSubmit}>
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        {/* More fields... */}
      </form>
    </Form>
  );
}
```

### Shared Validation Schemas

- Define validation schemas in the feature's `types` directory for reuse
- Import schemas from `src/features/[feature]/types`

```typescript
// src/features/auth/types/auth-schemas.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export type LoginValues = z.infer<typeof loginSchema>;
```

---

## Configuration

### Environment Variables

- Server-only variables: No prefix (e.g., `DATABASE_URL`).
- Client-accessible variables: `NEXT_PUBLIC_` prefix.
- Use `process.env` throughout the app correctly.

---

## Tooling & Quality

### Package Manager

- Use **Bun** for package management and script execution.
- No monorepo orchestration is used here.

```bash
bun dev      # Start development
bun build    # Build for production
bun lint     # Lint via Biome
bun format   # Format via Biome
bun test     # Run Bun Tests
```

### Code Quality

- Linting and formatting via **Biome**.
- Enforce strict TypeScript and zero-any policy.
- Use **Bun Test** for unit and component testing.

---

## Performance Optimization

### Core Web Vitals

Optimize for LCP, CLS, and FID:

- Minimize `"use client"` directives
- Use dynamic imports for non-critical components
- Implement proper image optimization
- Avoid layout shifts with proper sizing

```typescript
import dynamic from "next/dynamic";

// Lazy load non-critical components
const HeavyChart = dynamic(() => import("./HeavyChart"), {
  loading: () => <ChartSkeleton />,
  ssr: false,
});
```

### Client Component Guidelines

Limit `"use client"` to:

- Components requiring browser APIs
- Interactive elements (forms, modals)
- Small, focused client boundaries

Avoid `"use client"` for:

- Data fetching
- Complex state management
- Layout components

---

## Documentation & Change Management

- Keep `README.md` current with setup instructions
- Follow conventional commit format: `feat:`, `fix:`, `docs:`, `refactor:`

---

## Best Practices Summary

### When Adding Features

1. Inspect neighboring files for patterns before writing new code
2. Prefer incremental, well-scoped changes over sweeping rewrites
3. Ensure new features have corresponding server and client stories (UI, API, data layer, emails if needed)
4. Test the feature locally before considering it complete

### Code Review Checklist

- [ ] TypeScript types are accurate and complete
- [ ] No `any` types
- [ ] Server Components used where possible
- [ ] Forms use react-hook-form + zod
- [ ] Server Actions follow DAL pattern
- [ ] Mobile-first responsive design
- [ ] Accessibility considered (Radix primitives)
- [ ] No console.log statements in production code
- [ ] Biome linting passes

### When in Doubt

- Inspect neighboring files for patterns before writing new code
- Ask for clarification on product requirements rather than guessing
- Prefer incremental, well-scoped changes over sweeping rewrites
- Follow the official repository at [github.com/jenishshrestha/quickstart-to-ship-free](https://github.com/jenishshrestha/quickstart-to-ship-free)
