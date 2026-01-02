# Phase 2: Advanced Features - Implementation Steps

## 🎯 Implementation Plan

Follow these steps to build the advanced Todo API with pagination, filtering, sorting, and search.

---

## Step 1: Copy Core Files from Basic Project

Copy these files from `todo-api` to `todo-api-advanced`:

1. **Model:**
   - `src/main/java/com/example/todoapi/model/Todo.java`

2. **DTO:**
   - `src/main/java/com/example/todoapi/dto/TodoRequest.java`

3. **Exception:**
   - `src/main/java/com/example/todoapi/exception/TodoNotFoundException.java`
   - `src/main/java/com/example/todoapi/exception/GlobalExceptionHandler.java`

---

## Step 2: Create Response DTOs

### 2.1 Create TodoResponse.java

**Location:** `src/main/java/com/example/todoapi/dto/TodoResponse.java`

**Purpose:** Separate API response from entity

**Features:**
- Maps from Todo entity
- Controls what data is exposed
- Better API design

### 2.2 Create PagedResponse.java

**Location:** `src/main/java/com/example/todoapi/dto/PagedResponse.java`

**Purpose:** Generic pagination wrapper

**Features:**
- Wraps paginated content
- Includes pagination metadata
- Reusable for any entity

---

## Step 3: Enhance Repository

### 3.1 Update TodoRepository.java

**Add:**
- Pagination support (Page<Todo>)
- Search methods
- Custom JPQL queries
- Combined filter methods

**Key Methods:**
- `findAll(Pageable)` - Pagination
- `findByCompleted(Boolean, Pageable)` - Filter with pagination
- `searchTodos(String, Pageable)` - Search with pagination
- `findByCompletedAndSearch(...)` - Combined filters

---

## Step 4: Enhance Service Layer

### 4.1 Update TodoService.java

**Add:**
- `getAllTodos()` with parameters:
  - Pagination (page, size)
  - Sorting (sortBy, sortDir)
  - Filtering (completed)
  - Search (keyword)

**Logic:**
- Validate parameters
- Create Pageable object
- Apply filters
- Convert to DTOs
- Return PagedResponse

---

## Step 5: Enhance Controller

### 5.1 Update TodoController.java

**Add Query Parameters:**
- `@RequestParam` for all options
- Default values
- Optional parameters

**Update Methods:**
- GET endpoint with query params
- Return PagedResponse
- Use TodoResponse for single items

---

## Step 6: Test Implementation

### Test Cases:

1. **Basic Pagination**
   ```
   GET /api/todos?page=0&size=10
   ```

2. **Filtering**
   ```
   GET /api/todos?completed=true
   ```

3. **Sorting**
   ```
   GET /api/todos?sortBy=title&sortDir=asc
   ```

4. **Search**
   ```
   GET /api/todos?search=spring
   ```

5. **Combined**
   ```
   GET /api/todos?search=learn&completed=false&sortBy=createdAt&page=0&size=5
   ```

---

## 📝 Implementation Checklist

- [ ] Copy core files (Model, DTOs, Exceptions)
- [ ] Create TodoResponse.java
- [ ] Create PagedResponse.java
- [ ] Update TodoRepository with pagination methods
- [ ] Add custom search queries
- [ ] Update TodoService with advanced logic
- [ ] Update TodoController with query parameters
- [ ] Test pagination
- [ ] Test filtering
- [ ] Test sorting
- [ ] Test search
- [ ] Test combined queries

---

## 🎓 Key Concepts to Understand

1. **Pageable Interface** - Spring Data pagination
2. **Page Interface** - Paginated results
3. **@Query Annotation** - Custom JPQL queries
4. **@RequestParam** - Extract query parameters
5. **DTO Pattern** - Response DTOs
6. **Stream API** - Convert entities to DTOs

---

## 📚 Reference Files

All implementation code is available in:
- Repository methods
- Service logic
- Controller endpoints
- DTO classes

---

**Follow these steps to build your advanced Todo API! 🚀**

