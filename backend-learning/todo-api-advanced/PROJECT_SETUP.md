# Todo API Advanced - Project Setup Guide

## 🎯 Creating Your New Advanced Project

This guide will help you set up the new advanced Todo API project from scratch.

## 📋 Step 1: Create Project Structure

### Option A: Using Spring Initializr (Recommended)

1. Visit: https://start.spring.io/
2. Configure:
   - **Project:** Maven
   - **Language:** Java
   - **Spring Boot:** 3.2.0
   - **Group:** com.example
   - **Artifact:** todo-api-advanced
   - **Name:** todo-api-advanced
   - **Package:** com.example.todoapi
   - **Packaging:** Jar
   - **Java:** 17
3. **Dependencies:**
   - Spring Web
   - Spring Data JPA
   - MySQL Driver
   - Validation
   - Spring Boot DevTools
4. Generate and download
5. Extract to: `backend-learning/todo-api-advanced/`

### Option B: Copy from Basic Project

1. Copy the basic `todo-api` folder
2. Rename to `todo-api-advanced`
3. Update `pom.xml` artifact name
4. Update package names if needed

## 📋 Step 2: Update Configuration

### Database Configuration

Edit `src/main/resources/application.properties`:

```properties
# Use a different database for advanced project
spring.datasource.url=jdbc:mysql://localhost:3306/todo_advanced_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_password
```

### Port Configuration (Optional)

If you want to run both projects simultaneously:

```properties
server.port=8081  # Different port
```

## 📋 Step 3: Copy Core Files

Copy these files from basic project (we'll enhance them):

1. **Model:** `Todo.java` - Entity class
2. **DTO:** `TodoRequest.java` - Request DTO
3. **Exception:** `TodoNotFoundException.java` and `GlobalExceptionHandler.java`

## 📋 Step 4: Create Advanced Features

We'll create new files for advanced features:

1. **TodoResponse.java** - Response DTO
2. **PagedResponse.java** - Pagination wrapper
3. **Enhanced Repository** - With pagination and search
4. **Enhanced Service** - With advanced query logic
5. **Enhanced Controller** - With query parameters

## 📋 Step 5: Database Setup

### Create Database

```sql
CREATE DATABASE todo_advanced_db;
USE todo_advanced_db;
```

Or let the application create it automatically (with `createDatabaseIfNotExist=true`).

## 📋 Step 6: Run the Project

```bash
cd todo-api-advanced
mvn spring-boot:run
```

## ✅ Verification

1. Check application starts: `http://localhost:8080`
2. Test basic endpoint: `http://localhost:8080/api/todos`
3. Test pagination: `http://localhost:8080/api/todos?page=0&size=5`

## 🎓 What's Different from Basic Project?

### New Features:
- ✅ Pagination support
- ✅ Advanced filtering
- ✅ Dynamic sorting
- ✅ Search functionality
- ✅ Response DTOs
- ✅ Custom JPQL queries

### Enhanced:
- Repository with custom queries
- Service with advanced logic
- Controller with query parameters

## 📁 Project Comparison

| Feature | Basic Project | Advanced Project |
|---------|--------------|------------------|
| CRUD Operations | ✅ | ✅ |
| Pagination | ❌ | ✅ |
| Filtering | ❌ | ✅ |
| Sorting | ❌ | ✅ |
| Search | ❌ | ✅ |
| Response DTOs | ❌ | ✅ |
| Custom Queries | ❌ | ✅ |

## 🚀 Next Steps

1. ✅ Set up project structure
2. ✅ Configure database
3. ✅ Copy core files
4. ✅ Implement advanced features (follow implementation guide)
5. ✅ Test all features

---

**Ready to build the advanced version! 🎉**

