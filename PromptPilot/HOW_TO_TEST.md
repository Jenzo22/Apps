# How to Test PromptPilot

## 🚀 Quick Start Testing

### Step 1: Install Dependencies
```bash
cd "H:\Code projects\Apps\PromptPilot"
npm install
```

### Step 2: Create Environment File (Optional)
Create `.env.local` in the project root:
```env
JWT_SECRET=test-secret-key-12345
OPENAI_API_KEY=your-key-here
```
**Note**: The app works without these - OpenAI API key is only needed for real AI feedback.

### Step 3: Start the Server
```bash
npm run dev
```

### Step 4: Open Browser
Go to: http://localhost:3000

---

## ✅ Testing Checklist

### 🏠 Home Page Test
- [ ] Page loads without errors
- [ ] Hero section displays
- [ ] "Start Learning Free" button works
- [ ] Features section visible
- [ ] Navigation links work

### 👤 Authentication Test

#### Sign Up
1. Click "Sign Up" in navbar
2. Fill form:
   - Name: `Test User`
   - Email: `test@example.com`
   - Password: `test1234`
3. Click "Sign Up" button

**Expected**: Redirects to dashboard, user logged in

#### Login
1. Click "Log Out" (if logged in)
2. Click "Log In"
3. Use credentials from signup
4. Click "Log In"

**Expected**: Redirects to dashboard

#### Dashboard
1. Navigate to `/dashboard`
2. Check stats cards show:
   - XP: 0
   - Streak: 1 (or 0)
   - Level: 1
   - Lessons: 0

**Expected**: All stats display correctly

### 📚 Learning Paths Test

1. Go to `/learn`
2. You should see 5 courses:
   - ChatGPT Mastery (Free)
   - Prompting for Marketing (Free)
   - Prompting for Developers (Premium)
   - Midjourney / Image Prompting (Premium)
   - AI Workflow Automation (Premium)

3. Click "ChatGPT Mastery"
4. You should see lesson list

**Expected**: Course page loads with lessons

5. Click on first lesson
6. Read content
7. Click "Mark as Complete"

**Expected**: 
- Success message
- +50 XP earned
- Lesson marked complete

### 💬 Practice Arena Test

1. Go to `/practice`
2. Enter test prompt: `Write a blog post about AI`
3. Click "Get Feedback"

**Expected**: 
- Loading indicator
- Feedback appears with:
  - Score (0-100)
  - Clarity/Specificity/Creativity ratings
  - Suggestions
  - Expert prompt
  - AI response

**Note**: Without OpenAI API key, you'll get mock feedback (which is fine for testing!)

### 📖 Prompt Library Test

1. Go to `/library`
2. Check prompts are visible
3. Try search: Type "email"
4. Try filter: Click "Productivity"
5. Click on a prompt card

**Expected**: 
- Prompts display
- Search filters results
- Category filter works
- Modal opens with prompt details

### 🧠 AI Coach Test

1. Go to `/coach`
2. Check sections:
   - Daily Challenges
   - AI Trick of the Day
   - Improvement Tips
   - Progress Summary

**Expected**: All sections load

3. Click on a challenge
4. Check modal opens

**Expected**: Challenge details shown

### 🏆 Leaderboard Test

1. Go to `/leaderboard`
2. Check displays:
   - Top 3 podium
   - Full leaderboard list
   - Stats summary

**Expected**: All elements visible

### 👤 Profile Test

1. Click profile icon in navbar
2. Go to `/profile`
3. Check displays:
   - User info
   - XP and level
   - Streak
   - Settings

**Expected**: Profile page loads correctly

### 💰 Pricing Test

1. Go to `/pricing`
2. Check displays:
   - Free plan
   - Premium plan ($9.99/month)
   - Course packs
   - Corporate section

**Expected**: All pricing info visible

### 🔒 Premium Lock Test

1. Go to `/learn`
2. Click "Prompting for Developers" (Premium)
3. Try to access a lesson

**Expected**: 
- Lock icon shown
- "Premium Only" button
- Cannot access content

---

## 🐛 Troubleshooting

### Server Won't Start
- Check Node.js is installed: `node --version`
- Check dependencies: `npm install`
- Check port 3000 is free

### Authentication Errors
- Check `.env.local` has `JWT_SECRET`
- Clear browser cache
- Try incognito mode

### Database Errors
- Check `data/` directory is created (auto-created on first use)
- Check file permissions
- Delete `data/` folder to reset

### OpenAI API Errors
- App works without API key (uses mock data)
- Check API key format if using
- Check API quota if using

### Page Not Loading
- Check browser console for errors
- Check terminal for server errors
- Verify all files are in place

---

## 📊 Manual Test Scenarios

### Scenario 1: New User Journey
```
1. Visit homepage
2. Sign up
3. Go to Learn → ChatGPT Mastery
4. Complete first lesson
5. Check XP increased
6. Go to Practice Arena
7. Try a prompt
8. Check feedback received
```

### Scenario 2: Daily Use
```
1. Log in
2. Check streak
3. Complete daily challenge
4. Practice a prompt
5. Check leaderboard ranking
```

### Scenario 3: Premium Features
```
1. View premium course
2. See lock
3. Go to pricing
4. View premium benefits
```

---

## ✅ Success Criteria

The app is working if:
- ✅ All pages load without errors
- ✅ Authentication works (signup/login/logout)
- ✅ Lessons can be completed
- ✅ XP system tracks progress
- ✅ Practice arena gives feedback
- ✅ Library displays prompts
- ✅ Navigation works everywhere
- ✅ Responsive on mobile

---

## 🎯 Quick Test Command

Once server is running, test these URLs:
- http://localhost:3000 (Home)
- http://localhost:3000/signup (Sign Up)
- http://localhost:3000/login (Login)
- http://localhost:3000/dashboard (Dashboard)
- http://localhost:3000/learn (Courses)
- http://localhost:3000/practice (Practice)
- http://localhost:3000/library (Library)
- http://localhost:3000/coach (AI Coach)
- http://localhost:3000/leaderboard (Leaderboard)
- http://localhost:3000/pricing (Pricing)

All should load without errors!

---

## 📝 Next Steps After Testing

1. **Add Content**: Add more lessons and prompts
2. **Customize**: Update branding, colors, content
3. **Deploy**: Push to Vercel/Netlify
4. **Add Payments**: Integrate Stripe for premium
5. **Upgrade DB**: Move to PostgreSQL/MongoDB

Happy Testing! 🎉


