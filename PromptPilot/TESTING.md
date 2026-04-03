# Testing Guide for PromptPilot

## 🧪 Quick Test Checklist

### Prerequisites
- [ ] Node.js installed (v18+)
- [ ] Dependencies installed (`npm install`)
- [ ] `.env.local` file created (optional for basic testing)

## 📋 Testing Steps

### 1. Installation & Setup Test

```bash
# Navigate to project
cd "H:\Code projects\Apps\PromptPilot"

# Install dependencies
npm install

# Create .env.local (optional - app works without it)
# Copy .env.example or create manually:
# JWT_SECRET=test-secret-key-12345
# OPENAI_API_KEY=your-key-here (optional)
```

**Expected Result**: No errors, all packages installed successfully.

---

### 2. Development Server Test

```bash
# Start dev server
npm run dev
```

**Expected Result**: 
- Server starts on http://localhost:3000
- No compilation errors
- Browser shows the landing page

**Check**: Open http://localhost:3000 in browser

---

### 3. Authentication Testing

#### Test Sign Up
1. Navigate to `/signup`
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test1234
3. Click "Sign Up"

**Expected Result**: 
- User created successfully
- Redirected to `/dashboard`
- Navbar shows user XP

#### Test Login
1. Navigate to `/login`
2. Use credentials from signup
3. Click "Log In"

**Expected Result**: 
- Login successful
- Redirected to dashboard
- User data persists

#### Test Logout
1. Click profile icon in navbar
2. Go to `/profile`
3. Click "Log Out"

**Expected Result**: 
- Redirected to home page
- User session cleared

---

### 4. Learning Paths Testing

#### Test Course List
1. Navigate to `/learn`
2. Check all 5 courses are visible

**Expected Result**: 
- ChatGPT Mastery (Free)
- Prompting for Marketing (Free)
- Prompting for Developers (Premium)
- Midjourney / Image Prompting (Premium)
- AI Workflow Automation (Premium)

#### Test Course Access
1. Click on "ChatGPT Mastery" (free course)
2. Check lesson list loads

**Expected Result**: 
- See course page with lessons
- Lessons are numbered and ordered
- Free lessons accessible
- Premium lessons show lock icon

#### Test Lesson Completion
1. Click on a lesson
2. Read through content
3. Click "Mark as Complete"

**Expected Result**: 
- Success message shown
- XP earned (50 XP)
- Lesson marked as completed
- Progress updates

---

### 5. Practice Arena Testing

#### Test Prompt Submission
1. Navigate to `/practice`
2. Enter a test prompt: "Write a blog post about AI"
3. Click "Get Feedback"

**Expected Result**: 
- Loading state shown
- Feedback appears with:
  - Score (0-100)
  - Clarity, Specificity, Creativity ratings
  - Suggestions for improvement
  - Expert prompt version
  - AI response

#### Test Without API Key
- If no OpenAI API key: Mock feedback should appear
- If API key present: Real AI feedback

**Expected Result**: 
- App doesn't crash
- Feedback appears (mock or real)

---

### 6. Prompt Library Testing

#### Test Library Access
1. Navigate to `/library`
2. Check prompts are displayed

**Expected Result**: 
- Sample prompts visible
- Categories filterable
- Search works

#### Test Search & Filter
1. Use search bar: "email"
2. Select category: "Productivity"
3. Click on a prompt

**Expected Result**: 
- Filtered results shown
- Prompt detail modal opens
- Shows template, tags, usage count

---

### 7. AI Coach Testing

#### Test Coach Page
1. Navigate to `/coach`
2. Check sections load

**Expected Result**: 
- Daily challenges visible
- "AI Trick of the Day" shown
- Improvement tips displayed
- Progress summary (if logged in)

#### Test Challenge Selection
1. Click on a daily challenge
2. Check modal opens

**Expected Result**: 
- Challenge details shown
- XP reward displayed
- "Start Challenge" button works

---

### 8. Leaderboard Testing

#### Test Leaderboard
1. Navigate to `/leaderboard`
2. Check rankings

**Expected Result**: 
- Top 3 podium visible
- Full leaderboard list
- Stats summary at bottom

---

### 9. Dashboard Testing

#### Test Dashboard (Logged In)
1. Navigate to `/dashboard`
2. Check stats cards

**Expected Result**: 
- Total XP displayed
- Streak shown
- Lessons completed count
- Current level
- Quick action buttons work

#### Test Dashboard (Not Logged In)
1. Log out
2. Try to access `/dashboard`

**Expected Result**: 
- Redirected to `/login`

---

### 10. Gamification Testing

#### Test XP System
1. Complete a lesson
2. Check XP increases

**Expected Result**: 
- XP increases by 50
- Level calculates correctly (100 XP per level)
- Progress bar updates

#### Test Streak
1. Log in today
2. Check streak count

**Expected Result**: 
- Streak increments if logged in yesterday
- Streak resets if missed a day

---

### 11. Premium Features Testing

#### Test Premium Lock
1. Try to access premium course
2. Check lock behavior

**Expected Result**: 
- Lock icon shown
- "Premium Only" button
- Cannot access lesson

#### Test Pricing Page
1. Navigate to `/pricing`
2. Check plans displayed

**Expected Result**: 
- Free plan shown
- Premium plan shown
- Course packs listed
- Corporate section visible

---

### 12. Navigation Testing

#### Test Navbar Links
- Click each navbar link
- Check routing works

**Expected Result**: 
- All links navigate correctly
- Active state highlights
- Responsive menu works on mobile

---

### 13. Responsive Design Testing

#### Test Mobile View
1. Open browser dev tools
2. Switch to mobile view (375px)
3. Check all pages

**Expected Result**: 
- Layout adapts
- Text readable
- Buttons accessible
- No horizontal scroll

---

### 14. Data Persistence Testing

#### Test Data Storage
1. Create account
2. Complete a lesson
3. Close browser
4. Reopen and log in

**Expected Result**: 
- Data persists
- Progress saved
- XP and streak maintained

---

## 🐛 Common Issues & Solutions

### Issue: "Module not found"
**Solution**: Run `npm install` again

### Issue: "Cannot find module 'fs'"
**Solution**: This is normal - Next.js handles file system differently. Ensure you're using API routes.

### Issue: "OpenAI API Error"
**Solution**: App works without API key (uses mock data). Check API key if you want real feedback.

### Issue: "Database not found"
**Solution**: The `data/` directory is created automatically on first API call.

### Issue: "Auth not working"
**Solution**: Check JWT_SECRET is set in `.env.local`

---

## ✅ Acceptance Criteria

The app should:
- ✅ Allow users to sign up and log in
- ✅ Display learning courses and lessons
- ✅ Track user progress and XP
- ✅ Provide practice arena with feedback
- ✅ Show prompt library
- ✅ Display leaderboard
- ✅ Work on mobile and desktop
- ✅ Persist data across sessions
- ✅ Handle errors gracefully

---

## 🚀 Performance Testing

### Test Page Load Times
- Homepage: < 2 seconds
- Dashboard: < 1 second
- Practice Arena: < 1 second

### Test API Response Times
- Auth: < 500ms
- Lessons: < 300ms
- Feedback: < 5 seconds (with API) or < 1 second (mock)

---

## 📝 Manual Test Scenarios

### Scenario 1: New User Journey
1. Sign up → Explore courses → Complete first lesson → Check XP → Practice prompt → View leaderboard
2. **Expected**: Smooth flow, all features accessible

### Scenario 2: Returning User
1. Log in → Check dashboard → Continue course → Maintain streak
2. **Expected**: Progress saved, streak maintained

### Scenario 3: Premium Features
1. View premium course → See lock → Go to pricing → Consider upgrade
2. **Expected**: Clear upgrade path, features locked appropriately

---

## 🔍 Debugging Tips

### Check Browser Console
- Look for JavaScript errors
- Check network requests
- Verify API responses

### Check Server Logs
- Watch terminal for errors
- Check API route responses
- Verify database operations

### Check Database Files
- Located in `data/` directory
- JSON files should be readable
- Check user data is saved

---

## 📊 Test Coverage Areas

- [x] Authentication (signup, login, logout)
- [x] Learning paths (courses, lessons)
- [x] Practice arena (feedback, AI response)
- [x] Prompt library (browse, search, filter)
- [x] Gamification (XP, streaks, leaderboard)
- [x] Dashboard (stats, quick actions)
- [x] Navigation (all routes)
- [x] Responsive design
- [x] Data persistence
- [x] Error handling

---

Happy Testing! 🎉


