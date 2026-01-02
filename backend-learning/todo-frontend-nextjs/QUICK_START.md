# Quick Start - Todo Frontend

## ✅ Pre-requisites

- Node.js 18+ installed
- Backend API running on `http://localhost:8081`

## 🚀 Run the Application

### Step 1: Install Dependencies (if not done)
```bash
cd todo-frontend-nextjs
npm install
```

### Step 2: Configure API URL

Create `.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:8081/api
```

### Step 3: Start Development Server
```bash
npm run dev
```

### Step 4: Open Browser
```
http://localhost:3000
```

---

## ✅ Verification

1. **Frontend Running?**
   - Check: `http://localhost:3000`
   - Should show Todo App interface

2. **Backend Connected?**
   - Try creating a todo
   - Should appear in the list

3. **All Features Working?**
   - ✅ Create todo
   - ✅ Edit todo
   - ✅ Delete todo
   - ✅ Toggle complete
   - ✅ Search
   - ✅ Filter
   - ✅ Sort
   - ✅ Pagination

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Change port
npm run dev -- -p 3001
```

### API Connection Error
- Check backend is running on port 8081
- Verify `.env.local` has correct URL
- Check browser console for errors

### Build Errors
```bash
# Clean and rebuild
rm -rf .next
npm run build
```

---

**Your frontend should now be running! 🎉**

