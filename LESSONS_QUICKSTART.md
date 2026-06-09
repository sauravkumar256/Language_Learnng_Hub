# 🚀 Quick Start - W3Schools Language Learning Platform

Get the platform running in 5 minutes!

---

## ⚡ Prerequisites

- Node.js installed
- MongoDB running (local or Atlas)
- Backend and frontend cloned

---

## 📋 Step 1: Backend Setup (2 minutes)

```bash
# Navigate to backend
cd backend

# Install dependencies (if not done)
npm install

# Load initial lessons into database
node src/seedData/seedLessons.js
```

Expected Output:
```
🚀 Lesson Seeding Script
✅ Connected to MongoDB
✅ Successfully created 5 lessons!
✅ Seeding completed successfully!
```

---

## 🎯 Step 2: Start Services (1 minute)

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Output: `Server is running on port 5000`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```
Browser opens to http://localhost:3000

---

## 👤 Step 3: Create Account (1 minute)

1. Click **"Sign Up"** button
2. Enter: Name, Email, Password
3. Click **"Register"**
4. Redirected to Login
5. Enter credentials
6. Click **"Login"**
7. Redirected to Dashboard ✅

---

## 📚 Step 4: Access Lessons (1 minute)

1. Click **"Lessons"** in navigation bar
2. See all lessons with:
   - Title & description
   - Difficulty level (color badge)
   - Duration
   - Category
   - Progress bar (if started)

---

## 🎓 Step 5: Take a Lesson

### Browse
1. Filter by **Category** (HTML, CSS, JavaScript, etc.)
2. Filter by **Level** (Beginner, Intermediate, Advanced)
3. Search by keyword
4. Click lesson card to start

### Learn Content
1. **Content Tab**: Read lesson material
2. **Examples Tab**: View code examples with "Copy" button
3. **Exercises Tab**: Practice programming

### Complete Exercise
1. Read question and instructions
2. Write code in editor
3. Click **"Show Solution"** to see answer
4. Click **"Mark as Complete"** to track progress

---

## 📊 Track Progress

- **Lesson Card**: Shows completion %
- **Progress Bar**: Visual progress indicator
- **Dashboard**: View overall stats

---

## 💡 Current Lessons

### HTML (20 min each)
- ✅ Introduction to HTML
- ✅ HTML Forms and Input

### CSS (20 min each)
- ✅ CSS Basics and Selectors

### JavaScript (30 min)
- ✅ JavaScript Basics

### Python (25 min)
- ✅ Python Introduction

---

## 🔧 Useful Commands

```bash
# Reseed lessons (clears and recreates)
node backend/src/seedData/seedLessons.js

# Stop backend
Ctrl + C

# Stop frontend
Ctrl + C

# View logs
npm run dev  # includes logs
```

---

## 🎨 Key Features

| Feature | Location |
|---------|----------|
| Browse Lessons | Navigation > Lessons |
| Read Content | Lesson Detail > Content Tab |
| View Examples | Lesson Detail > Examples Tab |
| Practice Code | Lesson Detail > Exercises Tab |
| Track Progress | Dashboard / Lesson Card |
| Filter Lessons | Lessons Page > Category/Level |
| Search Lessons | Lessons Page > Search Box |

---

## 🌈 Design Highlights

- **Dark Theme**: Professional #282A35 header
- **Green Accents**: #4caf50 for actions
- **Responsive**: Works on mobile, tablet, desktop
- **Clean Layout**: Distraction-free learning
- **Code Highlighting**: Syntax highlighting for code

---

## ❓ Troubleshooting

### "Lessons not loading"
→ Check MongoDB is running  
→ Verify backend API running on port 5000

### "Seed script fails"
→ Ensure MONGODB_URI is set in .env  
→ Check MongoDB connection

### "Can't access lessons page"
→ Make sure you're logged in  
→ Check "Lessons" link in navigation

### "Page styling looks off"
→ Clear browser cache (Ctrl+F5)  
→ Try different browser

---

## 📚 Next Steps

1. **Complete First Lesson** - Start with "Introduction to HTML"
2. **Explore Categories** - Try JavaScript or Python
3. **Track Progress** - Check dashboard for completion stats
4. **Add More Lessons** - Use admin panel (if admin)

---

## 📖 Read More

- Full Guide: [LESSONS_GUIDE.md](LESSONS_GUIDE.md)
- What's New: [UPDATE_SUMMARY.md](UPDATE_SUMMARY.md)
- API Docs: [API_REFERENCE.md](API_REFERENCE.md)
- Setup Help: [QUICKSTART.md](QUICKSTART.md)

---

## ✅ Verification Checklist

- [ ] Node.js installed (`node -v`)
- [ ] MongoDB running
- [ ] Backend dependencies installed (`npm install`)
- [ ] Seed data loaded (no errors)
- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] Can create account
- [ ] Can login
- [ ] Lessons page loads
- [ ] Can start a lesson

---

**Ready to Learn?** Go to http://localhost:3000 and click "Lessons"! 🎓

---

*Version 1.0 | 2024*
