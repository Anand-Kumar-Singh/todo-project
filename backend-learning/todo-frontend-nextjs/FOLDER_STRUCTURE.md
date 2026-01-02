# Folder Structure Explanation

## 📁 Feature-Based Architecture

This project uses a **feature-based folder structure**, which organizes code by features rather than by file type.

## 🎯 Why Feature-Based?

### Traditional Structure (Not Used)
```
components/
  ├── TodoList.tsx
  ├── TodoItem.tsx
  └── TodoForm.tsx
services/
  └── todoService.ts
types/
  └── todo.types.ts
```

**Problems:**
- Hard to find related files
- Scattered across folders
- Difficult to understand feature boundaries

### Feature-Based Structure (Used)
```
features/
  └── todos/
      ├── components/
      ├── api/
      ├── context/
      └── types/
```

**Benefits:**
- ✅ All todo-related code in one place
- ✅ Easy to find files
- ✅ Clear feature boundaries
- ✅ Scalable - add new features easily

## 📂 Complete Structure

```
todo-frontend-nextjs/
│
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout (wraps all pages)
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global CSS styles
│
├── features/                     # Feature modules
│   └── todos/                   # Todo feature
│       │
│       ├── api/                 # API layer
│       │   └── todoApi.ts      # API client functions
│       │
│       ├── components/          # React components
│       │   ├── TodoContainer.tsx    # Main container
│       │   ├── TodoHeader.tsx      # Page header
│       │   ├── TodoList.tsx        # Todo list
│       │   ├── TodoItem.tsx        # Individual todo item
│       │   ├── TodoAddForm.tsx     # Add todo form
│       │   ├── TodoEditForm.tsx    # Edit todo form
│       │   ├── TodoFilters.tsx     # Filter controls
│       │   ├── TodoPagination.tsx   # Pagination controls
│       │   └── EmptyState.tsx      # Empty state message
│       │
│       ├── context/             # State management
│       │   └── TodoContext.tsx  # React Context for todos
│       │
│       └── types/               # TypeScript types
│           └── todo.types.ts    # Type definitions
│
├── public/                      # Static assets (images, etc.)
│
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript config
├── next.config.js               # Next.js config
└── .env.local                   # Environment variables
```

## 📋 Folder Details

### `/app` - Next.js App Router

**Purpose:** Next.js 14 App Router directory

**Files:**
- `layout.tsx` - Root layout, wraps all pages
- `page.tsx` - Home page component
- `globals.css` - Global styles

### `/features/todos` - Todo Feature Module

**Purpose:** All todo-related functionality

#### `/api` - API Layer
- `todoApi.ts` - Functions to call backend API
- Uses Axios for HTTP requests
- Handles all API communication

#### `/components` - UI Components
- **TodoContainer** - Main wrapper, manages layout
- **TodoHeader** - Page title and subtitle
- **TodoList** - Displays list of todos
- **TodoItem** - Individual todo card
- **TodoAddForm** - Form to create new todo
- **TodoEditForm** - Form to edit existing todo
- **TodoFilters** - Search, filter, and sort controls
- **TodoPagination** - Page navigation
- **EmptyState** - Message when no todos

#### `/context` - State Management
- `TodoContext.tsx` - React Context for global state
- Provides todos, loading, error states
- Provides functions to create, update, delete todos

#### `/types` - TypeScript Types
- `todo.types.ts` - Type definitions
- Todo interface
- API response types
- Filter types

## 🔄 Data Flow

```
User Action
    ↓
Component (e.g., TodoItem)
    ↓
Context Hook (useTodo)
    ↓
API Function (todoApi)
    ↓
Backend API
    ↓
Response
    ↓
Context Update
    ↓
Component Re-render
```

## 🎨 Emotion CSS Organization

Each component has its styles defined using Emotion:

```tsx
// Component with Emotion styling
const StyledButton = styled.button`
  padding: 0.75rem;
  background: #667eea;
  color: white;
  border-radius: 6px;
`;
```

**Benefits:**
- Styles co-located with components
- No CSS file management
- Dynamic styling with props
- Scoped styles (no conflicts)

## 📦 Adding New Features

To add a new feature (e.g., "users"):

```
features/
  ├── todos/          # Existing
  └── users/          # New feature
      ├── api/
      ├── components/
      ├── context/
      └── types/
```

**Same structure, isolated feature!**

## ✅ Best Practices

1. **One feature per folder** - Keep features separate
2. **Co-locate related code** - Keep components, API, types together
3. **Use TypeScript** - Type safety everywhere
4. **Emotion for styling** - CSS-in-JS for each component
5. **Context for state** - Global state in context folder

## 🎓 Key Takeaways

- **Feature-based** = Organized by feature, not file type
- **Scalable** = Easy to add new features
- **Maintainable** = Easy to find and update code
- **Modern** = Uses latest Next.js and React patterns

---

**This structure scales well for large applications! 🚀**

