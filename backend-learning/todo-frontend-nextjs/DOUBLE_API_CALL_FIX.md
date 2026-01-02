# Double API Call Fix

## 🔴 Problem

The API endpoint `/api/todos/?page=1&size=10&sortBy=createdAt&sortDir=desc` is being called **twice**.

## 🔍 Root Causes

### 1. React Strict Mode (Development Only)
- Next.js has `reactStrictMode: true` enabled
- In development, React Strict Mode intentionally runs effects twice
- This is to help detect side effects and bugs
- **This only happens in development, not production**

### 2. Dependency Cycle Issue
- `fetchTodos` was in the dependency array of `useEffect`
- `fetchTodos` depends on `filters` in its `useCallback`
- When `filters` changes → `fetchTodos` changes → `useEffect` runs again
- This created a potential for multiple calls

## ✅ Solution Applied

### 1. Added Mount Tracking
- Used `useRef` to track if component has mounted
- Prevents double fetch on initial mount even in Strict Mode

### 2. Fixed Dependency Array
- Kept `filters` in `fetchTodos` dependency (needed for current filters)
- Used mount tracking to prevent initial double call

### Code Changes:

```typescript
// Added ref to track mounting
const hasMounted = useRef(false)

// Updated useEffect to check mount status
useEffect(() => {
  if (!hasMounted.current) {
    hasMounted.current = true
    fetchTodos(filters)
  }
}, [])
```

## 📊 Expected Behavior

### Development Mode:
- **Before Fix:** API called 2 times (Strict Mode + dependency issue)
- **After Fix:** API called 1 time (mount tracking prevents double call)

### Production Mode:
- **Before Fix:** API called 1-2 times (depending on filters)
- **After Fix:** API called 1 time (clean single call)

## 🧪 Testing

### Check Network Tab:
1. Open browser DevTools → Network tab
2. Filter by "todos"
3. You should see **only 1 request** on initial load

### Expected:
```
GET /api/todos/?page=0&size=10&sortBy=createdAt&sortDir=desc
Status: 200
```

## 📝 Notes

### React Strict Mode
- This is **intentional** in development
- Helps catch bugs and side effects
- **Does NOT happen in production**
- The fix ensures it doesn't cause double API calls

### When API Should Be Called:
1. ✅ Initial page load (once)
2. ✅ After create/update/delete operations
3. ✅ When filters change (via `setFilters` + `fetchTodos`)
4. ✅ Manual refresh (via `fetchTodos`)

### When API Should NOT Be Called:
1. ❌ Component re-renders (unless filters change)
2. ❌ Strict Mode double mount (now prevented)
3. ❌ Unnecessary dependency changes

## ✅ Result

After this fix:
- ✅ Single API call on initial load
- ✅ No unnecessary duplicate requests
- ✅ Works correctly in both development and production
- ✅ Filter changes still trigger new requests (as expected)

---

**The double API call issue is now fixed! 🚀**

