# Todo API Advanced - Phase 2 Project

## 🎯 Project Overview

This is an enhanced version of the Todo API with advanced features:
- ✅ Pagination
- ✅ Filtering
- ✅ Sorting
- ✅ Search Functionality
- ✅ Advanced Query Parameters

## 📚 What You'll Learn

- Spring Data Pagination (Pageable, Page)
- Custom JPQL Queries
- Query Parameters Handling
- DTO Pattern (Response DTOs)
- Advanced Repository Methods
- Combined Filtering Logic

## 🚀 Quick Start

### Prerequisites
- Java 17+
- Maven 3.6+
- MySQL Server

### Setup

1. **Update Database Configuration**
   Edit `src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:mysql://localhost:3306/todo_advanced_db?createDatabaseIfNotExist=true
   spring.datasource.username=root
   spring.datasource.password=your_password
   ```

2. **Run the Application**
   ```bash
   mvn spring-boot:run
   ```

3. **Test the API**
   - Base URL: `http://localhost:8080/api/todos`
   - See `USAGE_GUIDE.md` for examples

## 📁 Project Structure

```
todo-api-advanced/
├── src/
│   ├── main/
│   │   ├── java/com/example/todoapi/
│   │   │   ├── TodoApiAdvancedApplication.java
│   │   │   ├── controller/
│   │   │   │   └── TodoController.java
│   │   │   ├── service/
│   │   │   │   └── TodoService.java
│   │   │   ├── repository/
│   │   │   │   └── TodoRepository.java
│   │   │   ├── model/
│   │   │   │   └── Todo.java
│   │   │   ├── dto/
│   │   │   │   ├── TodoRequest.java
│   │   │   │   ├── TodoResponse.java
│   │   │   │   └── PagedResponse.java
│   │   │   └── exception/
│   │   │       ├── TodoNotFoundException.java
│   │   │       └── GlobalExceptionHandler.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
└── pom.xml
```

## 🧪 API Endpoints

### Advanced GET Endpoint

**GET /api/todos** - Get todos with pagination, filtering, sorting, and search

**Query Parameters:**
- `page` - Page number (default: 0)
- `size` - Items per page (default: 10, max: 100)
- `sortBy` - Field to sort by (default: createdAt)
- `sortDir` - Sort direction: asc/desc (default: desc)
- `completed` - Filter by completion status (optional)
- `search` - Search keyword (optional)

**Examples:**
```
GET /api/todos?page=0&size=10
GET /api/todos?completed=true
GET /api/todos?search=spring&sortBy=title&sortDir=asc
GET /api/todos?completed=false&search=learn&page=0&size=5
```

### Standard CRUD Endpoints

- **GET /api/todos/{id}** - Get todo by ID
- **POST /api/todos** - Create new todo
- **PUT /api/todos/{id}** - Update todo
- **DELETE /api/todos/{id}** - Delete todo

## 📖 Documentation

- **USAGE_GUIDE.md** - Detailed usage examples
- **IMPLEMENTATION_GUIDE.md** - Step-by-step implementation
- **LEARNING_NOTES.md** - Concepts learned

## 🎓 Key Features

1. **Pagination** - Handle large datasets efficiently
2. **Filtering** - Filter by completion status
3. **Sorting** - Sort by any field dynamically
4. **Search** - Full-text search in title/description
5. **Combined Queries** - Use all features together

## ✅ Next Steps

1. Complete this project
2. Understand pagination concepts
3. Practice with different query combinations
4. Move to Phase 3: Security & Authentication

---

**Happy Learning! 🚀**

