'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { BookOpen, Lock, CheckCircle, Clock, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/components/AuthProvider'

interface Course {
  id: string
  title: string
  description: string
  icon: string
  color: string
  lessons: number
  isPremium: boolean
  progress: number
}

const courses: Course[] = [
  {
    id: 'course_chatgpt',
    title: 'ChatGPT Mastery',
    description: 'Master the fundamentals of prompting ChatGPT for any task',
    icon: '💬',
    color: 'from-blue-500 to-cyan-500',
    lessons: 12,
    isPremium: false,
    progress: 0,
  },
  {
    id: 'course_marketing',
    title: 'Prompting for Marketing',
    description: 'Create compelling marketing copy with AI',
    icon: '📢',
    color: 'from-purple-500 to-pink-500',
    lessons: 8,
    isPremium: false,
    progress: 0,
  },
  {
    id: 'course_developers',
    title: 'Prompting for Developers',
    description: 'Level up your coding with AI assistance',
    icon: '💻',
    color: 'from-green-500 to-emerald-500',
    lessons: 10,
    isPremium: true,
    progress: 0,
  },
  {
    id: 'course_midjourney',
    title: 'Midjourney / Image Prompting',
    description: 'Create stunning images with AI',
    icon: '🎨',
    color: 'from-orange-500 to-red-500',
    lessons: 9,
    isPremium: true,
    progress: 0,
  },
  {
    id: 'course_automation',
    title: 'AI Workflow Automation',
    description: 'Automate your workflows with AI',
    icon: '⚡',
    color: 'from-yellow-500 to-amber-500',
    lessons: 7,
    isPremium: true,
    progress: 0,
  },
]

export default function LearnPage() {
  const { user } = useAuth()
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Learning Paths</h1>
        <p className="text-gray-600">Choose a course and start your journey to AI mastery</p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => {
          const isLocked = course.isPremium && (!user || !user.isPremium)
          
          return (
            <div
              key={course.id}
              className={`bg-white rounded-xl border-2 transition-all duration-200 ${
                isLocked
                  ? 'border-gray-200 opacity-75'
                  : 'border-gray-200 hover:border-primary-300 hover:shadow-lg cursor-pointer'
              }`}
              onClick={() => !isLocked && setSelectedCourse(course.id)}
            >
              <div className={`h-32 bg-gradient-to-br ${course.color} rounded-t-xl flex items-center justify-center text-6xl`}>
                {course.icon}
              </div>
              
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold">{course.title}</h3>
                  {isLocked && <Lock className="w-5 h-5 text-gray-400" />}
                </div>
                
                <p className="text-gray-600 text-sm mb-4">{course.description}</p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    <span>{course.lessons} lessons</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{course.lessons * 5} min</span>
                  </div>
                </div>
                
                {course.progress > 0 && (
                  <div className="mb-4">
                    <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                      <span>Progress</span>
                      <span>{course.progress}%</span>
                    </div>
                    <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary-600 rounded-full transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                )}
                
                {isLocked ? (
                  <Button variant="outline" className="w-full" disabled>
                    <Lock className="mr-2 w-4 h-4" />
                    Premium Only
                  </Button>
                ) : (
                  <Link href={`/learn/${course.id}`}>
                    <Button className="w-full">
                      {course.progress > 0 ? 'Continue' : 'Start Course'}
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {(!user || !user.isPremium) && (
        <div className="mt-12 bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl p-8 text-white text-center">
          <Sparkles className="w-12 h-12 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Unlock Premium Courses</h2>
          <p className="text-xl text-primary-50 mb-6">
            Get access to all courses, unlimited practice, and AI feedback
          </p>
          <Link href="/pricing">
            <Button variant="secondary" size="lg">
              Upgrade to Premium
            </Button>
          </Link>
        </div>
      )}
    </div>
  )
}


