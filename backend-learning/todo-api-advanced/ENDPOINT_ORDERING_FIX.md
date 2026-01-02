# Endpoint Ordering Fix

## 🔴 Problem

Getting validation error when calling `GET /api/todos/4`:
```json
{
    "title": "Title is required",
    "timestamp": "2026-01-02T11:25:45.967885",
    "status": 400
}
```

**Root Cause:** 
1. `@GetMapping("/")` conflicts with `@GetMapping("/{id}")`
2. Spring is matching `/api/todos/4` to the wrong endpoint
3. The order of endpoint declarations matters in Spring MVC

## ✅ Solution Applied

### 1. Fixed Path Mapping
- Changed `@GetMapping("/")` to `@GetMapping` (empty path)
- Empty path `@GetMapping` matches `/api/todos` exactly
- No conflict with `@GetMapping("/{id}")` which matches `/api/todos/{id}`

### 2. Reordered Endpoints
**Important:** In Spring MVC, more specific paths should come BEFORE less specific ones.

**Before (Wrong Order):**
```java
@GetMapping("/")           // Matches /api/todos/
@GetMapping("/{id}")       // Matches /api/todos/{id}
```

**After (Correct Order):**
```java
@GetMapping("/{id}")      // More specific - comes FIRST
@GetMapping               // Less specific - comes AFTER
```

### 3. Why Order Matters

Spring MVC matches endpoints in the order they're declared:
- If `@GetMapping("/")` comes first, it might match `/api/todos/4` incorrectly
- If `@GetMapping("/{id}")` comes first, it correctly matches `/api/todos/4`

## 📋 Current Endpoint Order

```java
1. @GetMapping("/health")     // Most specific - exact match
2. @GetMapping("/{id}")       // Path variable - specific pattern
3. @GetMapping                // Base path - least specific
```

## ✅ Endpoint Mappings

| Endpoint | URL Pattern | Matches |
|----------|-------------|---------|
| Health | `/api/todos/health` | Exact match |
| Get By ID | `/api/todos/{id}` | `/api/todos/4`, `/api/todos/123` |
| Get All | `/api/todos` | `/api/todos?page=0&size=10` |

## 🧪 Testing

### Test Get By ID:
```bash
curl http://localhost:8081/api/todos/4
```

### Expected Response:
```json
{
  "id": 4,
  "title": "Todo title",
  "description": "Description",
  "completed": false,
  "createdAt": "2026-01-02T11:20:00",
  "updatedAt": "2026-01-02T11:20:00"
}
```

### Test Get All:
```bash
curl "http://localhost:8081/api/todos?page=0&size=10"
```

## 📝 Key Rules

1. **Never use `@GetMapping("/")` when you have path variables**
   - Use `@GetMapping` (empty) for base path
   - Use `@GetMapping("/{id}")` for path variables

2. **Order matters in Spring MVC**
   - More specific paths first
   - Less specific paths last

3. **Path Variable Endpoints Should Come First**
   - `@GetMapping("/{id}")` before `@GetMapping`
   - Prevents incorrect matching

## ✅ After Restart

After restarting the application:
- ✅ `GET /api/todos/4` will work correctly
- ✅ `GET /api/todos` will work correctly
- ✅ No validation errors for GET requests

---

**The endpoint ordering is now correct! 🚀**

