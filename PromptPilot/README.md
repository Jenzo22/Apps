# PromptPilot 🚀

**"The Duolingo of AI — learn how to talk to AI systems fluently, in 5 minutes a day."**

PromptPilot is a gamified learning platform that teaches anyone how to think and write like a power user of AI through short, interactive lessons. Level up your prompt skills across different categories (writing, coding, design, business, etc.).

## ✨ Features

### 🧩 Guided Learning Paths
- Themed courses: ChatGPT Mastery, Marketing, Developers, Midjourney, Automation
- 3-5 minute daily "quests" that teach one concept at a time
- Progressive difficulty with clear examples

### 💬 Interactive Practice Arena
- Type real prompts and get live AI feedback
- Compare your output vs expert prompts
- Score on clarity, specificity, and creativity

### 🧠 AI Coach
- Personalized assistant with custom challenges
- Daily tips and "AI trick of the day"
- Feedback summaries and improvement suggestions

### 📚 Prompt Library & Templates
- Browse 1,000+ prompts by category
- Save, favorite, and share prompts
- Community-driven content

### 🏆 Gamification
- XP, streaks, badges, and leaderboards
- Daily/weekly challenges with rewards
- Level progression system

### 💸 Monetization
- **Freemium Core**: Basic lessons and limited practice
- **Premium Subscription**: $9.99/month or $79/year
  - Unlimited AI practice
  - All learning paths
  - Certification track
  - Advanced features
- **Course Packs**: One-time purchases for specialized topics
- **Corporate Licenses**: B2B team training

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Authentication**: JWT + bcrypt
- **Database**: JSON file-based (easily upgradeable to PostgreSQL/MongoDB)
- **AI Integration**: OpenAI API
- **Icons**: Lucide React

## 📦 Installation

1. **Clone and navigate to the project:**
   ```bash
   cd "H:\Code projects\Apps\PromptPilot"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   Create a `.env.local` file:
   ```env
   JWT_SECRET=your-secret-key-here
   OPENAI_API_KEY=your-openai-api-key-here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open [http://localhost:3000](http://localhost:3000)** in your browser

## 📁 Project Structure

```
PromptPilot/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── auth/         # Authentication endpoints
│   │   ├── lessons/      # Lesson management
│   │   ├── practice/     # Practice arena feedback
│   │   └── progress/      # User progress tracking
│   ├── dashboard/        # User dashboard
│   ├── learn/            # Learning paths and courses
│   ├── practice/         # Interactive practice arena
│   ├── library/          # Prompt library
│   ├── leaderboard/      # Rankings and stats
│   ├── coach/            # AI Coach page
│   ├── pricing/          # Pricing page
│   └── layout.tsx        # Root layout
├── components/           # React components
│   ├── ui/              # UI components (Button, etc.)
│   ├── Navbar.tsx       # Navigation bar
│   ├── AuthProvider.tsx # Authentication context
│   └── FeatureCard.tsx  # Feature cards
├── lib/                  # Utilities and database
│   ├── db.ts            # Database operations
│   └── utils.ts         # Helper functions
├── data/                 # JSON database files (created at runtime)
└── package.json
```

## 🎯 Key Features Implementation

### Authentication
- JWT-based authentication
- Secure password hashing with bcrypt
- Protected routes and API endpoints

### Database
- JSON file-based storage (MVP-ready)
- Easy to migrate to PostgreSQL/MongoDB
- Schema for users, lessons, prompts, progress

### Gamification
- XP system with level calculation
- Streak tracking (daily login)
- Progress tracking per lesson
- Leaderboard rankings

### AI Integration
- OpenAI API for prompt feedback
- Real-time analysis of user prompts
- Expert prompt suggestions
- AI response generation

## 🔐 Environment Variables

Required:
- `JWT_SECRET`: Secret key for JWT token signing
- `OPENAI_API_KEY`: OpenAI API key for AI feedback (optional for demo mode)

## 🚀 Deployment

### Vercel (Recommended)
1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms
- Build: `npm run build`
- Start: `npm start`

## 📝 Future Enhancements

- [ ] Upgrade to PostgreSQL/MongoDB
- [ ] Real-time notifications
- [ ] Mobile app (React Native)
- [ ] Social features (sharing, comments)
- [ ] Advanced analytics dashboard
- [ ] Stripe integration for payments
- [ ] Email notifications
- [ ] Multi-language support

## 🤝 Contributing

This is a complete MVP implementation. To extend:
1. Add more lessons and courses
2. Enhance AI feedback algorithms
3. Add more gamification features
4. Implement payment processing
5. Add social features

## 📄 License

This project is a demonstration/portfolio piece. Feel free to use as a starting point for your own projects.

## 🎓 Learning Resources

The app includes sample lessons on:
- Prompt structure basics
- Chain-of-thought prompting
- Role-based prompting
- Output formatting
- And more...

## 💡 Tips for Users

1. **Start with basics**: Complete the ChatGPT Mastery course first
2. **Practice daily**: Maintain your streak for bonus XP
3. **Use the Practice Arena**: Get real-time feedback on your prompts
4. **Explore the Library**: Find prompts for your specific needs
5. **Check the AI Coach**: Get daily tips and challenges

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS


