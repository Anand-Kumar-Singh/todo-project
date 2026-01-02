# Todo App Frontend - Next.js

## 🎯 Project Overview

A modern Todo application frontend built with Next.js 14, TypeScript, and Emotion CSS. Features a clean, responsive UI with full CRUD operations, filtering, sorting, search, and pagination.

## 📚 Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Emotion CSS** - CSS-in-JS styling
- **Axios** - HTTP client for API calls
- **React Context** - State management

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Backend API running on `http://localhost:8081`

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure API URL**
   
   Create `.env.local` (or copy from `.env.example`):
   ```env
   NEXT_PUBLIC_API_URL=http://localhost:8081/api
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```

4. **Open Browser**
   ```
   http://localhost:3000
   ```

## 📁 Project Structure

```
todo-frontend-nextjs/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Home page
│   └── globals.css             # Global styles
├── features/
│   └── todos/
│       ├── api/
│       │   └── todoApi.ts      # API client
│       ├── components/
│       │   ├── TodoContainer.tsx
│       │   ├── TodoHeader.tsx
│       │   ├── TodoList.tsx
│       │   ├── TodoItem.tsx
│       │   ├── TodoAddForm.tsx
│       │   ├── TodoEditForm.tsx
│       │   ├── TodoFilters.tsx
│       │   ├── TodoPagination.tsx
│       │   └── EmptyState.tsx
│       ├── context/
│       │   └── TodoContext.tsx  # Global state
│       └── types/
│           └── todo.types.ts    # TypeScript types
├── package.json
├── tsconfig.json
└── next.config.js
```

## 🎨 Features

### ✅ Core Features

- **Create Todo** - Add new todos with title and description
- **Read Todos** - View all todos with pagination
- **Update Todo** - Edit existing todos
- **Delete Todo** - Remove todos
- **Toggle Complete** - Mark todos as done/pending

### ✅ Advanced Features

- **Pagination** - Navigate through pages of todos
- **Search** - Search todos by title/description
- **Filtering** - Filter by completion status
- **Sorting** - Sort by date, title, etc.
- **Real-time Updates** - Automatic refresh after operations

## 🎨 UI Features

- **Modern Design** - Clean, professional interface
- **Responsive** - Works on all screen sizes
- **Emotion CSS** - Styled components with CSS-in-JS
- **Smooth Animations** - Hover effects and transitions
- **Loading States** - Visual feedback during operations
- **Error Handling** - User-friendly error messages

## 📋 Component Structure

### Feature-Based Organization

Each feature (todos) has its own folder with:
- **api/** - API client functions
- **components/** - React components
- **context/** - State management
- **types/** - TypeScript definitions

### Component Hierarchy

```
TodoContainer
├── TodoHeader
├── TodoFilters
│   └── TodoAddForm
├── TodoList
│   └── TodoItem (multiple)
│       └── TodoEditForm (when editing)
└── TodoPagination
```

## 🔧 Configuration

### Environment Variables

Create `.env.local`:

```env
NEXT_PUBLIC_API_URL=http://localhost:8081/api
```

### API Configuration

The API URL is configured in:
- `features/todos/api/todoApi.ts`

Update if your backend runs on a different port.

## 🧪 Usage Examples

### Create Todo
1. Enter title in "Add New Todo" form
2. Optionally add description
3. Click "Add Todo"

### Edit Todo
1. Click "Edit" button on any todo
2. Modify title, description, or status
3. Click "Save"

### Filter Todos
1. Use search box to find todos
2. Select status filter (All/Pending/Completed)
3. Choose sort field and direction
4. Click "Apply Filters"

### Pagination
1. Use Previous/Next buttons
2. Click page numbers to jump to specific page
3. Shows current page and total pages

## 🎓 Key Concepts

### 1. Feature-Based Structure
- Organizes code by feature
- Easy to find and maintain
- Scalable architecture

### 2. Emotion CSS
- CSS-in-JS styling
- Component-scoped styles
- Dynamic styling with props

### 3. Context API
- Global state management
- Shared across components
- No prop drilling

### 4. TypeScript
- Type safety
- Better IDE support
- Catch errors early

## 🐛 Troubleshooting

### API Connection Error
- Check backend is running on port 8081
- Verify `NEXT_PUBLIC_API_URL` in `.env.local`
- Check CORS settings on backend

### Styling Not Working
- Ensure Emotion is configured in `next.config.js`
- Check `@emotion/react` and `@emotion/styled` are installed

### Build Errors
```bash
npm run build
```
Check for TypeScript errors and fix them.

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Emotion CSS Documentation](https://emotion.sh/docs/introduction)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## ✅ Next Steps

1. Add authentication
2. Add user-specific todos
3. Add drag-and-drop reordering
4. Add dark mode
5. Add todo categories/tags

---

**Happy Coding! 🚀**

