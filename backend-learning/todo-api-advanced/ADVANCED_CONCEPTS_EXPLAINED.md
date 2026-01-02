# Advanced Concepts in Todo API - Detailed Explanation

## 🎯 Overview

This document explains all the new concepts added in the Advanced Todo API compared to the basic version. Each concept is explained with code examples and real-world applications.

---

## 📚 New Concepts Added

### 1. **Pagination** 📄
### 2. **Custom JPQL Queries** 🔍
### 3. **Query Parameters** 🔗
### 4. **DTO Pattern (Response DTOs)** 📦
### 5. **Stream API** 🌊
### 6. **Generic Types** 🔄
### 7. **Dynamic Sorting** 📊
### 8. **Advanced Filtering Logic** 🎛️
### 9. **Search Functionality** 🔎
### 10. **Parameter Validation** ✅

---

## 1. 📄 Pagination

### What is Pagination?

**Pagination** divides large datasets into smaller, manageable pages. Instead of returning all 10,000 todos at once, you return 10-20 at a time.

### Why Use Pagination?

**Without Pagination:**
```java
// Returns ALL todos - could be thousands!
List<Todo> todos = repository.findAll(); // ❌ Slow, memory intensive
```

**With Pagination:**
```java
// Returns only 10 todos per page
Page<Todo> todos = repository.findAll(pageable); // ✅ Fast, efficient
```

### Key Components

#### **Pageable Interface**
```java
Pageable pageable = PageRequest.of(page, size, sort);
```

**What it does:**
- Specifies which page to retrieve
- Sets how many items per page
- Includes sorting information

**Example:**
```java
Pageable pageable = PageRequest.of(0, 10, Sort.by("createdAt").descending());
// Page 0, 10 items per page, sorted by createdAt descending
```

#### **Page Interface**
```java
Page<Todo> todoPage = repository.findAll(pageable);
```

**What it contains:**
- `getContent()` - List of todos for this page
- `getNumber()` - Current page number
- `getSize()` - Items per page
- `getTotalElements()` - Total number of todos
- `getTotalPages()` - Total number of pages
- `isFirst()` - Is this the first page?
- `isLast()` - Is this the last page?

### Implementation in Repository

```java
// Basic pagination
Page<Todo> findAll(Pageable pageable);

// Pagination with filter
Page<Todo> findByCompleted(Boolean completed, Pageable pageable);
```

### Real-World Example

**Request:**
```
GET /api/todos?page=2&size=10
```

**What happens:**
1. User requests page 2 (0-indexed, so 3rd page)
2. Each page has 10 items
3. Returns items 20-29 (if they exist)

**Response:**
```json
{
  "content": [...10 todos...],
  "page": 2,
  "size": 10,
  "totalElements": 50,
  "totalPages": 5,
  "first": false,
  "last": false
}
```

### Benefits

- ✅ **Performance** - Faster queries
- ✅ **Memory** - Less memory usage
- ✅ **User Experience** - Faster page loads
- ✅ **Scalability** - Handles millions of records

---

## 2. 🔍 Custom JPQL Queries

### What is JPQL?

**JPQL** (Java Persistence Query Language) is a database-independent query language for JPA. It's similar to SQL but works with entities instead of tables.

### Why Custom Queries?

**Spring Data Method Names:**
```java
// Limited - can only do simple queries
List<Todo> findByTitle(String title);
```

**Custom JPQL:**
```java
// Can do complex queries
@Query("SELECT t FROM Todo t WHERE " +
       "LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
       "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
Page<Todo> searchTodos(@Param("keyword") String keyword, Pageable pageable);
```

### @Query Annotation

```java
@Query("SELECT t FROM Todo t WHERE " +
       "LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
       "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
Page<Todo> searchTodos(@Param("keyword") String keyword, Pageable pageable);
```

**Breakdown:**
- `@Query` - Marks this as a custom query
- `SELECT t FROM Todo t` - Select from Todo entity (not table)
- `WHERE` - Conditions
- `LOWER()` - Case-insensitive search
- `LIKE` - Pattern matching
- `CONCAT('%', :keyword, '%')` - SQL LIKE pattern
- `:keyword` - Named parameter
- `@Param("keyword")` - Maps method parameter to query parameter

### Query Examples in Our Code

#### Example 1: Search Todos
```java
@Query("SELECT t FROM Todo t WHERE " +
       "LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
       "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
Page<Todo> searchTodos(@Param("keyword") String keyword, Pageable pageable);
```

**What it does:**
- Searches in both `title` and `description`
- Case-insensitive (LOWER)
- Partial matching (LIKE with %)
- Supports pagination

**SQL Generated:**
```sql
SELECT * FROM todos 
WHERE LOWER(title) LIKE LOWER('%spring%') 
   OR LOWER(description) LIKE LOWER('%spring%')
LIMIT 10 OFFSET 0;
```

#### Example 2: Combined Filter and Search
```java
@Query("SELECT t FROM Todo t WHERE " +
       "t.completed = :completed AND " +
       "(LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
       "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%')))")
Page<Todo> findByCompletedAndSearch(@Param("completed") Boolean completed, 
                                     @Param("keyword") String keyword, 
                                     Pageable pageable);
```

**What it does:**
- Filters by completion status
- AND searches by keyword
- Combines multiple conditions

### Benefits

- ✅ **Flexibility** - Complex queries
- ✅ **Performance** - Optimized queries
- ✅ **Database Independent** - Works with any JPA provider
- ✅ **Type Safety** - Compile-time checking

---

## 3. 🔗 Query Parameters

### What are Query Parameters?

**Query parameters** are values passed in the URL after `?`. They allow clients to customize API requests.

### URL Structure

```
http://localhost:8080/api/todos?page=0&size=10&sortBy=title&completed=true
                              ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
                              Query Parameters
```

### @RequestParam Annotation

```java
@GetMapping
public ResponseEntity<PagedResponse<TodoResponse>> getAllTodos(
        @RequestParam(defaultValue = "0") int page,
        @RequestParam(defaultValue = "10") int size,
        @RequestParam(required = false) String sortBy,
        @RequestParam(required = false) String sortDir,
        @RequestParam(required = false) Boolean completed,
        @RequestParam(required = false) String search) {
    // ...
}
```

### Parameter Types

#### **Required Parameters**
```java
@RequestParam int page  // Must be provided, else 400 error
```

#### **Optional Parameters**
```java
@RequestParam(required = false) String search  // Can be omitted
```

#### **Default Values**
```java
@RequestParam(defaultValue = "0") int page  // Uses 0 if not provided
@RequestParam(defaultValue = "10") int size  // Uses 10 if not provided
```

### Examples

**Request 1: Basic**
```
GET /api/todos
```
**Parameters used:** page=0, size=10 (defaults)

**Request 2: With Pagination**
```
GET /api/todos?page=2&size=20
```
**Parameters:** page=2, size=20

**Request 3: With Filter**
```
GET /api/todos?completed=true
```
**Parameters:** completed=true, page=0, size=10 (defaults)

**Request 4: Combined**
```
GET /api/todos?page=0&size=10&sortBy=title&sortDir=asc&completed=false&search=learn
```
**All parameters specified**

### Benefits

- ✅ **Flexibility** - Clients control what they get
- ✅ **Efficiency** - Only fetch what's needed
- ✅ **User Experience** - Customizable results
- ✅ **API Design** - RESTful best practice

---

## 4. 📦 DTO Pattern (Response DTOs)

### What is DTO?

**DTO** (Data Transfer Object) is a design pattern that separates the data structure used for API communication from the internal entity model.

### Why Use DTOs?

**Without DTOs (Returning Entity Directly):**
```java
@GetMapping("/{id}")
public ResponseEntity<Todo> getTodoById(@PathVariable Long id) {
    return ResponseEntity.ok(todo); // ❌ Exposes internal structure
}
```

**Problems:**
- Exposes all entity fields
- Can't control what's returned
- Tight coupling between API and database

**With DTOs:**
```java
@GetMapping("/{id}")
public ResponseEntity<TodoResponse> getTodoById(@PathVariable Long id) {
    TodoResponse response = new TodoResponse(todo); // ✅ Controlled response
    return ResponseEntity.ok(response);
}
```

**Benefits:**
- Control what's exposed
- Can add computed fields
- Version API independently
- Better security

### TodoResponse DTO

```java
public class TodoResponse {
    private Long id;
    private String title;
    private String description;
    private Boolean completed;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    // Constructor from entity
    public TodoResponse(Todo todo) {
        this.id = todo.getId();
        this.title = todo.getTitle();
        // ... map all fields
    }
}
```

**What it does:**
- Separates API response from entity
- Can add/remove fields without changing entity
- Can add computed fields (e.g., `daysSinceCreated`)

### PagedResponse DTO

```java
public class PagedResponse<T> {
    private List<T> content;      // The actual data
    private int page;            // Current page
    private int size;            // Items per page
    private long totalElements;  // Total items
    private int totalPages;      // Total pages
    private boolean first;       // Is first page?
    private boolean last;        // Is last page?
}
```

**Generic Type `<T>`:**
- Can be used with any entity type
- `PagedResponse<TodoResponse>`
- `PagedResponse<UserResponse>`
- Reusable for any paginated response

### Benefits

- ✅ **Separation of Concerns** - API layer separate from data layer
- ✅ **Flexibility** - Change API without changing entities
- ✅ **Security** - Hide sensitive fields
- ✅ **Versioning** - Different DTOs for different API versions

---

## 5. 🌊 Stream API

### What is Stream API?

**Stream API** is a Java 8+ feature for processing collections in a functional programming style.

### Why Use Streams?

**Traditional Approach:**
```java
List<TodoResponse> content = new ArrayList<>();
for (Todo todo : todoPage.getContent()) {
    TodoResponse response = new TodoResponse(todo);
    content.add(response);
}
```

**Stream API:**
```java
List<TodoResponse> content = todoPage.getContent()
        .stream()
        .map(TodoResponse::new)
        .collect(Collectors.toList());
```

### Stream Operations Used

#### **1. stream()**
```java
.stream()
```
Converts collection to stream

#### **2. map()**
```java
.map(TodoResponse::new)
```
Transforms each element (Todo → TodoResponse)

**Method Reference:**
- `TodoResponse::new` is shorthand for `todo -> new TodoResponse(todo)`

#### **3. collect()**
```java
.collect(Collectors.toList())
```
Collects stream back to a List

### Complete Example

```java
// Convert Page<Todo> to List<TodoResponse>
List<TodoResponse> content = todoPage.getContent()
        .stream()                           // Create stream
        .map(TodoResponse::new)             // Transform each Todo to TodoResponse
        .collect(Collectors.toList());      // Collect to List
```

**Step by step:**
1. `getContent()` - Get List<Todo>
2. `.stream()` - Convert to Stream<Todo>
3. `.map(TodoResponse::new)` - Transform to Stream<TodoResponse>
4. `.collect(Collectors.toList())` - Convert to List<TodoResponse>

### Benefits

- ✅ **Readability** - More concise code
- ✅ **Functional Style** - Declarative programming
- ✅ **Performance** - Can be parallelized
- ✅ **Modern Java** - Best practice

---

## 6. 🔄 Generic Types

### What are Generics?

**Generics** allow you to write code that works with different types while maintaining type safety.

### PagedResponse<T>

```java
public class PagedResponse<T> {
    private List<T> content;
    // ...
}
```

**The `<T>` is a type parameter:**
- `T` can be any type
- Provides type safety
- Reusable for any entity

### Usage Examples

```java
// For Todo responses
PagedResponse<TodoResponse> todoResponse = new PagedResponse<>(...);

// For User responses (if you had User entity)
PagedResponse<UserResponse> userResponse = new PagedResponse<>(...);

// For any other entity
PagedResponse<ProductResponse> productResponse = new PagedResponse<>(...);
```

### Benefits

- ✅ **Reusability** - One class for all entities
- ✅ **Type Safety** - Compile-time type checking
- ✅ **No Casting** - No need for type casting
- ✅ **Code Reduction** - Don't duplicate code

---

## 7. 📊 Dynamic Sorting

### What is Dynamic Sorting?

**Dynamic sorting** allows clients to specify how results should be sorted at runtime, rather than hardcoding it.

### Implementation

```java
// Create Sort object based on parameters
Sort sort = sortDir.equalsIgnoreCase("asc") 
    ? Sort.by(sortBy).ascending() 
    : Sort.by(sortBy).descending();

// Use in Pageable
Pageable pageable = PageRequest.of(page, size, sort);
```

### How It Works

**Request:**
```
GET /api/todos?sortBy=title&sortDir=asc
```

**Code Execution:**
```java
String sortBy = "title";      // From request
String sortDir = "asc";       // From request

// Create Sort object
Sort sort = Sort.by("title").ascending();

// Use in Pageable
Pageable pageable = PageRequest.of(0, 10, sort);
```

**Result:**
- Todos sorted by `title` in ascending order (A-Z)

### Sort Object

```java
// Ascending
Sort.by("title").ascending()

// Descending
Sort.by("title").descending()

// Multiple fields
Sort.by("completed").ascending().and(Sort.by("title").descending())
```

### Examples

**Sort by Title (A-Z):**
```
GET /api/todos?sortBy=title&sortDir=asc
```

**Sort by Created Date (Newest First):**
```
GET /api/todos?sortBy=createdAt&sortDir=desc
```

**Sort by Completion Status:**
```
GET /api/todos?sortBy=completed&sortDir=asc
```

### Benefits

- ✅ **Flexibility** - Clients choose sorting
- ✅ **User Experience** - Users can sort as needed
- ✅ **No Code Changes** - Add new sort fields easily
- ✅ **RESTful** - Standard API pattern

---

## 8. 🎛️ Advanced Filtering Logic

### What is Advanced Filtering?

**Advanced filtering** allows combining multiple filter conditions dynamically based on what parameters are provided.

### Implementation Logic

```java
Page<Todo> todoPage;

// Apply filters and search
if (search != null && !search.trim().isEmpty()) {
    // Search with optional completion filter
    if (completed != null) {
        todoPage = repository.findByCompletedAndSearch(completed, search.trim(), pageable);
    } else {
        todoPage = repository.searchTodos(search.trim(), pageable);
    }
} else if (completed != null) {
    // Filter by completion status only
    todoPage = repository.findByCompleted(completed, pageable);
} else {
    // No filters, get all
    todoPage = repository.findAll(pageable);
}
```

### Decision Tree

```
Request comes in
    │
    ├─ Has search keyword?
    │   ├─ Yes → Has completed filter?
    │   │   ├─ Yes → findByCompletedAndSearch()
    │   │   └─ No → searchTodos()
    │   └─ No → Has completed filter?
    │       ├─ Yes → findByCompleted()
    │       └─ No → findAll()
```

### Examples

**Example 1: No Filters**
```
GET /api/todos
```
**Logic:** `findAll(pageable)`

**Example 2: Filter Only**
```
GET /api/todos?completed=true
```
**Logic:** `findByCompleted(true, pageable)`

**Example 3: Search Only**
```
GET /api/todos?search=spring
```
**Logic:** `searchTodos("spring", pageable)`

**Example 4: Both Filter and Search**
```
GET /api/todos?completed=false&search=learn
```
**Logic:** `findByCompletedAndSearch(false, "learn", pageable)`

### Benefits

- ✅ **Flexibility** - Multiple filter combinations
- ✅ **Performance** - Only applies needed filters
- ✅ **User Experience** - Powerful filtering
- ✅ **Maintainability** - Clear logic flow

---

## 9. 🔎 Search Functionality

### What is Search?

**Search** allows users to find todos by searching in title and description fields.

### Implementation

```java
@Query("SELECT t FROM Todo t WHERE " +
       "LOWER(t.title) LIKE LOWER(CONCAT('%', :keyword, '%')) OR " +
       "LOWER(t.description) LIKE LOWER(CONCAT('%', :keyword, '%'))")
Page<Todo> searchTodos(@Param("keyword") String keyword, Pageable pageable);
```

### How It Works

**Request:**
```
GET /api/todos?search=spring
```

**Query Generated:**
```sql
SELECT * FROM todos 
WHERE LOWER(title) LIKE LOWER('%spring%') 
   OR LOWER(description) LIKE LOWER('%spring%')
LIMIT 10 OFFSET 0;
```

**What it finds:**
- "Learn Spring Boot" ✅ (title contains "spring")
- "Spring framework tutorial" ✅ (title contains "spring")
- "Description: spring is great" ✅ (description contains "spring")
- "Learn Java" ❌ (doesn't contain "spring")

### Features

1. **Case-Insensitive**
   - `LOWER()` makes search case-insensitive
   - "Spring" = "spring" = "SPRING"

2. **Partial Matching**
   - `LIKE '%keyword%'` finds partial matches
   - "spring" finds "Spring Boot", "microspring", etc.

3. **Multiple Fields**
   - Searches in both `title` AND `description`
   - Uses `OR` condition

4. **Pagination Support**
   - Works with pagination
   - Returns paginated search results

### Examples

**Search for "learn":**
```
GET /api/todos?search=learn
```
Finds todos with "learn" in title or description

**Search + Filter:**
```
GET /api/todos?search=spring&completed=false
```
Finds incomplete todos containing "spring"

**Search + Sort:**
```
GET /api/todos?search=api&sortBy=title&sortDir=asc
```
Finds todos with "api", sorted by title

### Benefits

- ✅ **User Experience** - Easy to find todos
- ✅ **Flexibility** - Search across multiple fields
- ✅ **Performance** - Database-level search (fast)
- ✅ **Case-Insensitive** - Better UX

---

## 10. ✅ Parameter Validation

### What is Parameter Validation?

**Parameter validation** ensures that incoming parameters are valid before processing.

### Implementation

```java
// Validate and set defaults
if (page < 0) page = 0;                    // Page can't be negative
if (size <= 0) size = 10;                  // Size must be positive
if (size > 100) size = 100;                 // Max page size limit
if (sortBy == null || sortBy.isEmpty()) sortBy = "createdAt";  // Default sort
if (sortDir == null || sortDir.isEmpty()) sortDir = "desc";    // Default direction
```

### Validation Rules

| Parameter | Validation | Default | Max |
|-----------|-----------|---------|-----|
| `page` | Must be >= 0 | 0 | - |
| `size` | Must be > 0 | 10 | 100 |
| `sortBy` | Can't be null/empty | "createdAt" | - |
| `sortDir` | Can't be null/empty | "desc" | - |
| `completed` | Optional | null | - |
| `search` | Optional | null | - |

### Why Validate?

**Without Validation:**
```java
// User sends: ?page=-5&size=10000
Pageable pageable = PageRequest.of(-5, 10000); // ❌ Invalid!
```

**With Validation:**
```java
if (page < 0) page = 0;        // Fixes negative page
if (size > 100) size = 100;    // Limits page size
Pageable pageable = PageRequest.of(0, 100); // ✅ Valid!
```

### Benefits

- ✅ **Security** - Prevents invalid requests
- ✅ **Performance** - Prevents resource exhaustion
- ✅ **User Experience** - Graceful handling of bad input
- ✅ **Reliability** - Prevents errors

---

## 🔄 Complete Flow Example

### Request
```
GET /api/todos?page=1&size=20&sortBy=title&sortDir=asc&completed=false&search=learn
```

### Step-by-Step Execution

1. **Controller receives request**
   ```java
   @GetMapping
   public ResponseEntity<PagedResponse<TodoResponse>> getAllTodos(
       @RequestParam(defaultValue = "0") int page,        // = 1
       @RequestParam(defaultValue = "10") int size,      // = 20
       @RequestParam(required = false) String sortBy,    // = "title"
       @RequestParam(required = false) String sortDir,   // = "asc"
       @RequestParam(required = false) Boolean completed, // = false
       @RequestParam(required = false) String search)    // = "learn"
   ```

2. **Service validates parameters**
   ```java
   if (page < 0) page = 0;        // page = 1 (valid)
   if (size <= 0) size = 10;      // size = 20 (valid)
   if (size > 100) size = 100;    // size = 20 (valid)
   ```

3. **Service creates Sort object**
   ```java
   Sort sort = Sort.by("title").ascending();
   ```

4. **Service creates Pageable**
   ```java
   Pageable pageable = PageRequest.of(1, 20, sort);
   ```

5. **Service applies filters**
   ```java
   // Has search AND completed filter
   todoPage = repository.findByCompletedAndSearch(false, "learn", pageable);
   ```

6. **Repository executes query**
   ```sql
   SELECT * FROM todos 
   WHERE completed = false 
     AND (LOWER(title) LIKE '%learn%' OR LOWER(description) LIKE '%learn%')
   ORDER BY title ASC
   LIMIT 20 OFFSET 20;
   ```

7. **Service converts to DTOs**
   ```java
   List<TodoResponse> content = todoPage.getContent()
       .stream()
       .map(TodoResponse::new)
       .collect(Collectors.toList());
   ```

8. **Service creates PagedResponse**
   ```java
   return new PagedResponse<>(
       content,              // List of TodoResponse
       1,                    // page
       20,                   // size
       50,                   // totalElements
       3,                    // totalPages
       false,                // first
       false                 // last
   );
   ```

9. **Controller returns response**
   ```json
   {
     "content": [...20 todos...],
     "page": 1,
     "size": 20,
     "totalElements": 50,
     "totalPages": 3,
     "first": false,
     "last": false
   }
   ```

---

## 📊 Comparison: Basic vs Advanced

| Feature | Basic API | Advanced API |
|---------|-----------|--------------|
| **Get All** | Returns all | Paginated |
| **Filtering** | None | By completion status |
| **Sorting** | Hardcoded | Dynamic |
| **Search** | None | Full-text search |
| **Response** | Entity directly | DTOs |
| **Queries** | Method names | Custom JPQL |
| **Parameters** | None | Multiple query params |
| **Validation** | Basic | Advanced |

---

## 🎓 Key Takeaways

1. **Pagination** - Essential for large datasets
2. **Custom Queries** - Powerful for complex searches
3. **DTOs** - Best practice for API design
4. **Stream API** - Modern Java way to transform data
5. **Generics** - Reusable, type-safe code
6. **Dynamic Sorting** - Flexible user experience
7. **Advanced Filtering** - Combines multiple conditions
8. **Search** - Essential user feature
9. **Validation** - Prevents errors and abuse

---

## 🚀 Real-World Applications

These concepts are used in:
- ✅ **E-commerce APIs** - Product search, filtering, pagination
- ✅ **Social Media APIs** - Post feeds, search, sorting
- ✅ **Content Management** - Article search, pagination
- ✅ **Analytics APIs** - Data filtering, sorting
- ✅ **Admin Dashboards** - Table pagination, filtering

---

**These are production-ready patterns used in enterprise applications! 🎉**

