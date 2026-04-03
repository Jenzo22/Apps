# Quick Start Guide

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Environment Variables
Create a `.env.local` file in the root directory:
```env
JWT_SECRET=your-random-secret-key-here
OPENAI_API_KEY=your-openai-api-key-here
```

**Note**: The OpenAI API key is optional. Without it, the practice arena will show mock feedback.

### 3. Run the Development Server
```bash
npm run dev
```

### 4. Open Your Browser
Navigate to [http://localhost:3000](http://localhost:3000)

## 📝 First Steps

1. **Sign Up**: Create a new account
2. **Explore Courses**: Browse learning paths
3. **Try Practice Arena**: Test your prompts (works even without OpenAI API key)
4. **Check Leaderboard**: See rankings
5. **Visit AI Coach**: Get daily tips and challenges

## 🎯 Key Features to Try

### Learning Paths
- Navigate to `/learn` to see all courses
- Click on a course to see lessons
- Complete lessons to earn XP

### Practice Arena
- Go to `/practice`
- Write a prompt and get instant feedback
- Compare with expert versions

### Prompt Library
- Visit `/library` to browse prompts
- Search by category
- Copy prompts for your use

### AI Coach
- Check `/coach` for daily challenges
- Get personalized tips
- View your progress summary

## 🔧 Troubleshooting

### Database Issues
- The app uses JSON file storage by default
- Data is stored in the `data/` directory (created automatically)
- If you see errors, ensure the `data/` directory is writable

### API Errors
- OpenAI API errors won't break the app (falls back to mock data)
- Check your API key is valid if you want real AI feedback

### Build Errors
- Run `npm install` again if dependencies are missing
- Clear `.next` folder and rebuild: `rm -rf .next && npm run build`

## 📚 Next Steps

1. Add more lessons to courses
2. Customize the gamification system
3. Integrate payment processing (Stripe)
4. Upgrade to a real database (PostgreSQL/MongoDB)
5. Add more AI providers (Claude, etc.)

## 💡 Tips

- Start with the free tier to explore features
- Complete daily challenges to maintain streaks
- Use the Practice Arena to improve your prompts
- Check the AI Coach daily for tips

Enjoy learning AI prompting! 🎉


