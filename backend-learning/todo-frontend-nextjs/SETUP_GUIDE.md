# Todo Frontend - Setup Guide

## 🚀 Quick Setup

### Step 1: Install Dependencies

```bash
cd todo-frontend-nextjs
npm install
```

### Step 2: Configure Environment

Create `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8081/api
```

**Note:** Update the port if your backend runs on a different port.

### Step 3: Start Backend

Make sure your Spring Boot backend is running:
```bash
# In todo-api-advanced folder
mvn spring-boot:run
```

Backend should be on: `http://localhost:8081`

### Step 4: Start Frontend

```bash
npm run dev
```

Frontend will start on: `http://localhost:3000`

### Step 5: Open Browser

Visit: `http://localhost:3000`

## ✅ Verification

1. **Backend Running?**
   - Check: `http://localhost:8081/api/todos`
   - Should return JSON (empty array if no todos)

2. **Frontend Running?**
   - Check: `http://localhost:3000`
   - Should show Todo App interface

3. **Connection Working?**
   - Try creating a todo
   - Should appear in the list

## 🐛 Troubleshooting

### Port 3000 Already in Use
Change port in `package.json`:
```json
"dev": "next dev -p 3001"
```

### API Connection Error
- Check backend is running
- Verify `.env.local` has correct URL
- Check browser console for errors
- Verify CORS is enabled on backend

### Styling Not Working
- Ensure Emotion is installed: `npm install @emotion/react @emotion/styled`
- Check `next.config.js` has Emotion compiler enabled

---

**You're all set! 🎉**

