import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs'
import { join } from 'path'

const DB_DIR = join(process.cwd(), 'data')
const USERS_FILE = join(DB_DIR, 'users.json')
const LESSONS_FILE = join(DB_DIR, 'lessons.json')
const PROMPTS_FILE = join(DB_DIR, 'prompts.json')
const PROGRESS_FILE = join(DB_DIR, 'progress.json')

// Ensure data directory exists
if (!existsSync(DB_DIR)) {
  mkdirSync(DB_DIR, { recursive: true })
}

// Initialize files if they don't exist
function initFile(filePath: string, defaultData: any) {
  if (!existsSync(filePath)) {
    writeFileSync(filePath, JSON.stringify(defaultData, null, 2))
  }
}

initFile(USERS_FILE, [])
initFile(LESSONS_FILE, [])
initFile(PROMPTS_FILE, [])
initFile(PROGRESS_FILE, [])

export interface User {
  id: string
  email: string
  passwordHash: string
  name: string
  isPremium: boolean
  createdAt: string
  xp: number
  streak: number
  level: number
  lastActiveDate: string
}

export interface Lesson {
  id: string
  courseId: string
  title: string
  description: string
  content: string
  examples: Array<{ prompt: string; explanation: string }>
  duration: number // minutes
  order: number
  isPremium: boolean
}

export interface Course {
  id: string
  title: string
  description: string
  icon: string
  color: string
  lessons: Lesson[]
  isPremium: boolean
}

export interface Prompt {
  id: string
  title: string
  category: string
  content: string
  description: string
  tags: string[]
  authorId: string
  isPublic: boolean
  usageCount: number
  rating: number
  createdAt: string
}

export interface UserProgress {
  userId: string
  lessonId: string
  completed: boolean
  xpEarned: number
  completedAt: string | null
  attempts: number
}

export const db = {
  users: {
    getAll: (): User[] => {
      try {
        return JSON.parse(readFileSync(USERS_FILE, 'utf-8'))
      } catch {
        return []
      }
    },
    save: (users: User[]) => {
      writeFileSync(USERS_FILE, JSON.stringify(users, null, 2))
    },
    findById: (id: string): User | undefined => {
      return db.users.getAll().find(u => u.id === id)
    },
    findByEmail: (email: string): User | undefined => {
      return db.users.getAll().find(u => u.email === email)
    },
    create: (user: Omit<User, 'id' | 'createdAt' | 'xp' | 'streak' | 'level' | 'lastActiveDate'>): User => {
      const users = db.users.getAll()
      const newUser: User = {
        ...user,
        id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        xp: 0,
        streak: 0,
        level: 1,
        lastActiveDate: new Date().toISOString().split('T')[0],
      }
      users.push(newUser)
      db.users.save(users)
      return newUser
    },
    update: (id: string, updates: Partial<User>): User | null => {
      const users = db.users.getAll()
      const index = users.findIndex(u => u.id === id)
      if (index === -1) return null
      users[index] = { ...users[index], ...updates }
      db.users.save(users)
      return users[index]
    },
  },
  
  lessons: {
    getAll: (): Lesson[] => {
      try {
        return JSON.parse(readFileSync(LESSONS_FILE, 'utf-8'))
      } catch {
        return []
      }
    },
    save: (lessons: Lesson[]) => {
      writeFileSync(LESSONS_FILE, JSON.stringify(lessons, null, 2))
    },
    findByCourse: (courseId: string): Lesson[] => {
      return db.lessons.getAll().filter(l => l.courseId === courseId)
    },
    findById: (id: string): Lesson | undefined => {
      return db.lessons.getAll().find(l => l.id === id)
    },
  },
  
  prompts: {
    getAll: (): Prompt[] => {
      try {
        return JSON.parse(readFileSync(PROMPTS_FILE, 'utf-8'))
      } catch {
        return []
      }
    },
    save: (prompts: Prompt[]) => {
      writeFileSync(PROMPTS_FILE, JSON.stringify(prompts, null, 2))
    },
    findByCategory: (category: string): Prompt[] => {
      return db.prompts.getAll().filter(p => p.category === category && p.isPublic)
    },
    findById: (id: string): Prompt | undefined => {
      return db.prompts.getAll().find(p => p.id === id)
    },
    create: (prompt: Omit<Prompt, 'id' | 'createdAt' | 'usageCount' | 'rating'>): Prompt => {
      const prompts = db.prompts.getAll()
      const newPrompt: Prompt = {
        ...prompt,
        id: `prompt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        createdAt: new Date().toISOString(),
        usageCount: 0,
        rating: 0,
      }
      prompts.push(newPrompt)
      db.prompts.save(prompts)
      return newPrompt
    },
  },
  
  progress: {
    getAll: (): UserProgress[] => {
      try {
        return JSON.parse(readFileSync(PROGRESS_FILE, 'utf-8'))
      } catch {
        return []
      }
    },
    save: (progress: UserProgress[]) => {
      writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2))
    },
    findByUser: (userId: string): UserProgress[] => {
      return db.progress.getAll().filter(p => p.userId === userId)
    },
    findByLesson: (userId: string, lessonId: string): UserProgress | undefined => {
      return db.progress.getAll().find(p => p.userId === userId && p.lessonId === lessonId)
    },
    update: (userId: string, lessonId: string, updates: Partial<UserProgress>): UserProgress => {
      const allProgress = db.progress.getAll()
      let progress = allProgress.find(p => p.userId === userId && p.lessonId === lessonId)
      
      if (!progress) {
        progress = {
          userId,
          lessonId,
          completed: false,
          xpEarned: 0,
          completedAt: null,
          attempts: 0,
        }
        allProgress.push(progress)
      }
      
      Object.assign(progress, updates)
      db.progress.save(allProgress)
      return progress
    },
  },
}

// Initialize sample data
export function initializeSampleData() {
  const lessons = db.lessons.getAll()
  if (lessons.length === 0) {
    const sampleLessons: Lesson[] = [
      {
        id: 'lesson_1',
        courseId: 'course_chatgpt',
        title: 'Understanding Prompt Structure',
        description: 'Learn the basic components of effective prompts',
        content: 'A good prompt has three parts: task, context, and constraints. Task tells AI what to do, context provides background, and constraints set boundaries.',
        examples: [
          {
            prompt: 'Write a blog post about AI',
            explanation: 'Too vague - missing context and constraints',
          },
          {
            prompt: 'Write a 500-word blog post about the benefits of AI in healthcare, targeting medical professionals, with a professional but accessible tone.',
            explanation: 'Clear task, specific context, and defined constraints',
          },
        ],
        duration: 5,
        order: 1,
        isPremium: false,
      },
      {
        id: 'lesson_2',
        courseId: 'course_chatgpt',
        title: 'Chain-of-Thought Prompting',
        description: 'Improve AI reasoning with step-by-step thinking',
        content: 'Chain-of-thought prompting asks AI to show its work. This improves accuracy for complex problems.',
        examples: [
          {
            prompt: 'What is 23 * 47?',
            explanation: 'Direct question, AI may make calculation errors',
          },
          {
            prompt: 'Calculate 23 * 47 step by step, showing your work.',
            explanation: 'Forces AI to break down the problem, reducing errors',
          },
        ],
        duration: 5,
        order: 2,
        isPremium: false,
      },
    ]
    db.lessons.save(sampleLessons)
  }
  
  const prompts = db.prompts.getAll()
  if (prompts.length === 0) {
    const samplePrompts: Prompt[] = [
      {
        id: 'prompt_1',
        title: 'Professional Email Writer',
        category: 'productivity',
        content: 'Write a professional email to [recipient] about [topic]. Use a [tone] tone and include [specific details].',
        description: 'Generate professional emails quickly',
        tags: ['email', 'productivity', 'business'],
        authorId: 'system',
        isPublic: true,
        usageCount: 0,
        rating: 0,
        createdAt: new Date().toISOString(),
      },
      {
        id: 'prompt_2',
        title: 'Code Review Assistant',
        category: 'coding',
        content: 'Review this code for [language] and provide feedback on: code quality, potential bugs, performance improvements, and best practices.',
        description: 'Get AI-powered code reviews',
        tags: ['coding', 'review', 'development'],
        authorId: 'system',
        isPublic: true,
        usageCount: 0,
        rating: 0,
        createdAt: new Date().toISOString(),
      },
    ]
    db.prompts.save(samplePrompts)
  }
}


