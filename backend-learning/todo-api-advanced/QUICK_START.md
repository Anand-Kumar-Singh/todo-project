# Quick Start Guide - Todo API Advanced

## ✅ Pre-Flight Checklist

Before running, ensure:

- [ ] **Java 17+** installed
  ```bash
  java -version
  ```

- [ ] **Maven** installed
  ```bash
  mvn -version
  ```

- [ ] **MySQL** running
  ```bash
  mysql -u root -p
  ```

- [ ] **Port 8081** available
  ```bash
  lsof -i :8081  # Should be empty
  ```

---

## 🚀 Run the Application

### Step 1: Navigate to Project
```bash
cd todo-api-advanced
```

### Step 2: Update Database Password

Edit `src/main/resources/application.properties`:
```properties
spring.datasource.password=your_mysql_password
```

**If MySQL has no password, use:**
```properties
spring.datasource.password=
```

### Step 3: Clean and Build (First Time)
```bash
mvn clean install
```

### Step 4: Run Application
```bash
mvn spring-boot:run
```

### Step 5: Verify It's Running

You should see:
```
🚀 Todo API Advanced is running on http://localhost:8081
```

### Step 6: Test API

Open browser or use curl:
```bash
curl http://localhost:8081/api/todos
```

Should return: `[]` (empty array if no todos)

---

## 🐛 If It Still Doesn't Work

### Check 1: Database Connection
```bash
# Test MySQL connection
mysql -u root -p -e "SHOW DATABASES;"
```

### Check 2: Verify Configuration
```bash
# Check application.properties
cat src/main/resources/application.properties | grep -E "(url|username|password)"
```

### Check 3: Check Logs
Look for error messages in the console output.

### Check 4: Common Fixes

**Fix 1: Update Password**
```properties
spring.datasource.password=your_password
```

**Fix 2: Change Port (if 8081 is busy)**
```properties
server.port=8082
```

**Fix 3: Clean Build**
```bash
mvn clean install
```

---

## ✅ Success Indicators

When running successfully, you'll see:

1. **Build Success:**
   ```
   BUILD SUCCESS
   ```

2. **Application Started:**
   ```
   🚀 Todo API Advanced is running on http://localhost:8081
   ```

3. **Database Connected:**
   ```
   HikariPool-1 - Starting...
   HikariPool-1 - Start completed.
   ```

4. **API Responds:**
   ```bash
   curl http://localhost:8081/api/todos
   # Returns: []
   ```

---

## 📝 Next Steps

Once running:
1. Test creating a todo via Postman
2. Test all endpoints
3. Connect frontend (if created)

---

**Your application should now be running! 🎉**

