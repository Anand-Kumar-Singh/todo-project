# Common Issues and Quick Fixes

## 🔴 Issue: "Application run failed"

### Quick Fix:
```bash
# 1. Update password in application.properties
# 2. Clean and rebuild
mvn clean install
# 3. Run
mvn spring-boot:run
```

---

## 🔴 Issue: Database Connection Error

### Error Messages:
- "Public Key Retrieval is not allowed" ✅ Fixed
- "Access denied for user"
- "Communications link failure"

### Quick Fix:
1. **Set password in application.properties:**
   ```properties
   spring.datasource.password=your_password
   ```

2. **Start MySQL:**
   ```bash
   brew services start mysql  # Mac
   sudo systemctl start mysql  # Linux
   ```

3. **Test connection:**
   ```bash
   mysql -u root -p
   ```

---

## 🔴 Issue: Port Already in Use

### Quick Fix:
Change port in `application.properties`:
```properties
server.port=8082
```

Or kill the process:
```bash
lsof -ti:8081 | xargs kill -9  # Mac/Linux
```

---

## 🔴 Issue: Maven Dependencies Error

### Quick Fix:
```bash
# Clear cache and rebuild
rm -rf ~/.m2/repository
mvn clean install -U
```

---

## 🔴 Issue: Compilation Errors

### Quick Fix:
```bash
# Clean and rebuild
mvn clean compile

# If in IDE, refresh Maven project
```

---

## ✅ Verification Steps

### 1. Check Java
```bash
java -version  # Should be 17+
```

### 2. Check Maven
```bash
mvn -version
```

### 3. Check MySQL
```bash
mysql -u root -p
```

### 4. Check Port
```bash
lsof -i :8081
```

### 5. Check Configuration
```bash
# Verify password is set (not commented)
grep "spring.datasource.password" src/main/resources/application.properties
```

---

## 🚀 One-Command Fix

If nothing works, try this complete reset:

```bash
# Clean everything
mvn clean
rm -rf target

# Rebuild
mvn clean install

# Run
mvn spring-boot:run
```

---

**Most issues are fixed by setting the correct database password! 🔑**

