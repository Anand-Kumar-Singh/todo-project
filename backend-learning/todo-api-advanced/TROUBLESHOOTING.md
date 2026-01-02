# Troubleshooting Guide - Todo API Advanced

## 🔴 Common Issues and Solutions

### Issue 1: Application Won't Start

#### Error: "Application run failed"
**Possible Causes:**
1. Missing dependencies
2. Database connection error
3. Port already in use
4. Java version mismatch

**Solutions:**

**1. Clean and Rebuild:**
```bash
mvn clean install
mvn spring-boot:run
```

**2. Check Java Version:**
```bash
java -version  # Should be 17 or higher
```

**3. Check Port Availability:**
```bash
# Mac/Linux
lsof -i :8081

# Windows
netstat -ano | findstr :8081
```

If port is in use, change in `application.properties`:
```properties
server.port=8082
```

---

### Issue 2: Database Connection Error

#### Error: "Public Key Retrieval is not allowed"
**Solution:** Already fixed in `application.properties` with `allowPublicKeyRetrieval=true`

#### Error: "Access denied for user 'root'"
**Solution:**
1. Check MySQL password in `application.properties`
2. Verify MySQL is running
3. Test connection manually:
   ```bash
   mysql -u root -p
   ```

#### Error: "Unknown database 'todo_advanced_db'"
**Solution:**
- Database will be created automatically (with `createDatabaseIfNotExist=true`)
- Or create manually:
  ```sql
  CREATE DATABASE todo_advanced_db;
  ```

---

### Issue 3: Maven Dependencies Not Downloading

#### Error: "Could not resolve dependencies"
**Solutions:**

**1. Update Maven:**
```bash
mvn clean install -U
```

**2. Clear Maven Cache:**
```bash
# Mac/Linux
rm -rf ~/.m2/repository

# Windows
rmdir /s %USERPROFILE%\.m2\repository
```

**3. Check Internet Connection:**
- Maven needs internet to download dependencies

**4. Use Different Repository (if needed):**
Add to `pom.xml`:
```xml
<repositories>
    <repository>
        <id>central</id>
        <url>https://repo1.maven.org/maven2</url>
    </repository>
</repositories>
```

---

### Issue 4: Compilation Errors

#### Error: "Cannot find symbol"
**Solution:**
1. Clean build:
   ```bash
   mvn clean compile
   ```
2. Refresh IDE (IntelliJ: Maven → Reload Project)
3. Check imports are correct

#### Error: "Package does not exist"
**Solution:**
- Ensure all dependencies are in `pom.xml`
- Run `mvn clean install`

---

### Issue 5: Port Already in Use

#### Error: "Port 8081 is already in use"
**Solutions:**

**Option 1: Change Port**
Edit `application.properties`:
```properties
server.port=8082
```

**Option 2: Kill Process Using Port**
```bash
# Mac/Linux
lsof -ti:8081 | xargs kill -9

# Windows
netstat -ano | findstr :8081
taskkill /PID <PID> /F
```

---

### Issue 6: MySQL Not Running

#### Error: "Communications link failure"
**Solutions:**

**1. Start MySQL:**
```bash
# Mac
brew services start mysql

# Linux
sudo systemctl start mysql

# Windows
# Start MySQL service from Services
```

**2. Verify MySQL is Running:**
```bash
mysql -u root -p
```

**3. Check MySQL Port:**
```bash
# Should be 3306
netstat -an | grep 3306
```

---

## ✅ Step-by-Step Fix Checklist

### If Application Won't Start:

1. **Check Java Version**
   ```bash
   java -version  # Must be 17+
   ```

2. **Check MySQL is Running**
   ```bash
   mysql -u root -p
   ```

3. **Update Database Password**
   - Edit `application.properties`
   - Set correct password:
     ```properties
     spring.datasource.password=your_actual_password
     ```

4. **Clean and Rebuild**
   ```bash
   mvn clean install
   ```

5. **Check Port Availability**
   - Change port if needed

6. **Run Application**
   ```bash
   mvn spring-boot:run
   ```

---

## 🔍 Debug Steps

### 1. Check Logs
Look for specific error messages in console output.

### 2. Enable Debug Logging
Already enabled in `application.properties`:
```properties
logging.level.com.example.todoapi=DEBUG
```

### 3. Test Database Connection
```bash
mysql -u root -p -e "USE todo_advanced_db; SHOW TABLES;"
```

### 4. Verify Dependencies
```bash
mvn dependency:tree
```

### 5. Check Application Properties
- Database URL correct?
- Username/password correct?
- Port available?

---

## 🚀 Quick Fix Commands

### Complete Reset:
```bash
# 1. Clean build
mvn clean

# 2. Remove target folder
rm -rf target

# 3. Rebuild
mvn clean install

# 4. Run
mvn spring-boot:run
```

### Database Reset:
```sql
DROP DATABASE IF EXISTS todo_advanced_db;
CREATE DATABASE todo_advanced_db;
```

---

## 📝 Common Configuration Issues

### Issue: Password is Commented
```properties
# ❌ Wrong
#spring.datasource.password=root

# ✅ Correct
spring.datasource.password=root
```

### Issue: Wrong Database Name
```properties
# Check database name matches
spring.datasource.url=jdbc:mysql://localhost:3306/todo_advanced_db
```

### Issue: Missing Connection Parameters
```properties
# ✅ Complete URL
spring.datasource.url=jdbc:mysql://localhost:3306/todo_advanced_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
```

---

## 🆘 Still Not Working?

1. **Share the exact error message** from console
2. **Check application logs** for detailed errors
3. **Verify all prerequisites:**
   - Java 17+
   - Maven 3.6+
   - MySQL running
   - Port 8081 free

---

**Most issues are resolved by:**
1. Setting correct database password
2. Ensuring MySQL is running
3. Running `mvn clean install`
4. Checking port availability

