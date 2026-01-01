# AGENTS.md - WebApps Development Guide

This document provides guidelines for agents working on this React + TypeScript + Vite codebase.

## Build & Development Commands

### Available Commands
```bash
# Development
npm run dev          # Start development server (Vite)
npm run preview      # Preview production build

# Build & Lint
npm run build        # Build for production (tsc -b && vite build)
npm run lint         # Run ESLint on all files

# Type Checking
npx tsc --noEmit     # Type check without emitting files

# Note: No test framework is currently configured
```

### Running Single File
```bash
# Development server watches all files automatically
npm run dev
```

## Code Style Guidelines

### Imports Order
1. React imports
2. External library imports
3. Internal imports with path aliases
4. Relative imports

```typescript
// Example from src/Apps/Pong/App.tsx
import { useEffect, useRef, useState } from "react";
import Window from "@/components/window";
import LeftVertical from "./components/LeftVertical";
import RightVertical from "./components/RightVertical";
import Ball from "./components/Ball";
```

### Naming Conventions
- **Components**: PascalCase (e.g., `HomePage`, `Ball`, `Window`)
- **Files**: PascalCase for components, camelCase for utilities (e.g., `homePage.tsx`, `utils.ts`, `drag.ts`)
- **Variables/Functions**: camelCase (e.g., `gameStarted`, `handleWindowClick`)
- **Constants**: UPPER_SNAKE_CASE for true constants
- **Types/Interfaces**: PascalCase (e.g., `WindowProps`, `VariantProps`)

### TypeScript Guidelines
- **Strict Mode**: Enabled - always use explicit types
- **No `any`**: Avoid `any` type; use `unknown` or proper interfaces
- **Props**: Define interfaces for component props with JSDoc comments
- **Path Aliases**: Use `@/*` for `./src/*` imports

```typescript
// Example from src/components/window.tsx
type WindowProps = {
  /** Inner content to display */
  children?: React.ReactNode;
  /** CSS class overrides for the entire window */
  className?: string;
  /** CSS class overrides for the title bar area */
  titleBarClassName?: string;
  /** Content displayed inside the title bar */
  titleBarContent?: React.ReactNode;
};
```

### Component Structure
1. Use functional components with hooks
2. Define props interface at top
3. Use destructuring for props
4. Include return type annotation for complex components

```typescript
// Example pattern
const ComponentName = ({ prop1, prop2 }: ComponentProps) => {
  // Hooks at top
  const [state, setState] = useState<StateType>(initialValue);
  
  // Effects
  useEffect(() => {
    // Effect logic
  }, [dependencies]);
  
  // Handler functions
  const handleClick = () => {
    // Handler logic
  };
  
  // Return JSX
  return (
    <div>
      {/* Content */}
    </div>
  );
};

export default ComponentName;
```

### Styling with Tailwind CSS
- Use Tailwind CSS utility classes
- Use `cn()` utility from `@/lib/utils` for conditional classes
- Follow responsive design patterns
- Use semantic color names from shadcn/ui

```typescript
import { cn } from "@/lib/utils";

const Button = ({ className, variant, ...props }: ButtonProps) => {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium",
        "transition-all disabled:pointer-events-none disabled:opacity-50",
        variant === "default" && "bg-primary text-primary-foreground",
        className
      )}
      {...props}
    />
  );
};
```

### Error Handling
- Use TypeScript for compile-time error prevention
- Implement React Error Boundaries for runtime errors
- Use optional chaining and nullish coalescing
- Validate props with TypeScript interfaces

```typescript
// Safe access pattern
const value = data?.nested?.property ?? defaultValue;

// Type-safe error handling
try {
  // Risky operation
} catch (error) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

## Project Structure

```
src/
├── Apps/                    # Modular applications
│   └── Pong/               # Example: Pong game app
│       ├── components/     # App-specific components
│       └── App.tsx        # Main app component
├── assets/                 # Static assets
├── components/             # Shared components
│   ├── ui/                # shadcn/ui components
│   └── window.tsx         # Window component
├── lib/                    # Library utilities
│   └── utils.ts           # cn() utility function
├── pages/                  # Page components
│   └── homePage.tsx       # Home page
├── utils/                  # Utility functions
│   └── window/            # Window-related utilities
├── App.css
├── App.tsx                 # Root app component
└── main.tsx                # Entry point
```

### Adding New Apps
1. Create folder in `src/Apps/{AppName}/`
2. Follow existing Pong app structure
3. Export main component from `App.tsx`
4. Import and use in pages as needed

## TypeScript Configuration

### Key Settings
- `strict: true` - All strict type checking enabled
- `verbatimModuleSyntax: true` - Import/export consistency
- `noUnusedLocals: true` - Error on unused variables
- `noUnusedParameters: true` - Error on unused parameters
- Path alias: `@/*` → `./src/*`

### React Compiler
- React Compiler is enabled (babel-plugin-react-compiler)
- Follow React 19 patterns
- Use compiler-compatible patterns

## Development Workflow

### Before Committing
1. Run type check: `npx tsc --noEmit`
2. Run lint: `npm run lint`
3. Ensure build succeeds: `npm run build`

### Adding New Dependencies
1. Check if library aligns with existing stack (React 19, TypeScript, Tailwind)
2. Use `pnpm add` (project uses pnpm workspace)
3. Update type definitions if needed

### Component Creation Checklist
- [ ] Use PascalCase for component name
- [ ] Define props interface with JSDoc
- [ ] Use `cn()` for class merging
- [ ] Export component and variants if needed
- [ ] Add to appropriate directory structure
- [ ] Test in development server

## Missing Test Framework

**Note**: No test framework is currently configured. Consider adding:
- Vitest (recommended for Vite projects)
- React Testing Library
- Test commands in package.json

To add tests later:
```json
{
  "scripts": {
    "test": "vitest",
    "test:watch": "vitest --watch",
    "test:coverage": "vitest --coverage"
  }
}
```

## Performance Considerations
1. Use `React.memo()` for expensive components
2. Implement proper dependency arrays in `useEffect`
3. Use `useCallback` for event handlers passed as props
4. Consider code splitting for large apps
5. Follow React Compiler best practices

## Browser Support
- Modern browsers (ES2022+)
- React 19 features enabled
- Tailwind CSS v4

---

*Last Updated: January 1, 2026*
*Project: React + TypeScript + Vite Web Applications*