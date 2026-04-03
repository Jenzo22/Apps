'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, Lock, Clock } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/components/AuthProvider'

interface Lesson {
  id: string
  title: string
  description: string
  duration: number
  order: number
  isPremium: boolean
  completed: boolean
}

export default function CoursePage() {
  const params = useParams()
  const courseId = params.courseId as string
  const { user } = useAuth()
  const [lessons, setLessons] = useState<Lesson[]>([])

  useEffect(() => {
    // Fetch lessons for this course
    fetch(`/api/lessons?courseId=${courseId}`)
      .then(res => res.json())
      .then(data => {
        // Map to include completion status
        const lessonsWithStatus = data.lessons.map((lesson: any) => ({
          ...lesson,
          completed: false, // TODO: Check user progress
        }))
        setLessons(lessonsWithStatus.sort((a: Lesson, b: Lesson) => a.order - b.order))
      })
  }, [courseId])

  const courseNames: Record<string, string> = {
    course_chatgpt: 'ChatGPT Mastery',
    course_marketing: 'Prompting for Marketing',
    course_developers: 'Prompting for Developers',
    course_midjourney: 'Midjourney / Image Prompting',
    course_automation: 'AI Workflow Automation',
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/learn" className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6">
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Courses</span>
      </Link>

      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">{courseNames[courseId] || 'Course'}</h1>
        <p className="text-gray-600">Complete lessons to master AI prompting</p>
      </div>

      <div className="space-y-4">
        {lessons.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
            <p className="text-gray-500">Loading lessons...</p>
          </div>
        ) : (
          lessons.map((lesson, index) => {
            const isLocked = lesson.isPremium && (!user || !user.isPremium)

            return (
              <div
                key={lesson.id}
                className={`bg-white rounded-xl p-6 border-2 transition-all ${
                  isLocked
                    ? 'border-gray-200 opacity-75'
                    : lesson.completed
                    ? 'border-green-200 bg-green-50'
                    : 'border-gray-200 hover:border-primary-300 hover:shadow-md cursor-pointer'
                }`}
                onClick={() => !isLocked && (window.location.href = `/learn/${courseId}/${lesson.id}`)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold ${
                      lesson.completed
                        ? 'bg-green-100 text-green-700'
                        : isLocked
                        ? 'bg-gray-100 text-gray-400'
                        : 'bg-primary-100 text-primary-700'
                    }`}>
                      {lesson.completed ? (
                        <CheckCircle className="w-6 h-6" />
                      ) : isLocked ? (
                        <Lock className="w-6 h-6" />
                      ) : (
                        index + 1
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="text-xl font-bold">{lesson.title}</h3>
                        {isLocked && <Lock className="w-4 h-4 text-gray-400" />}
                      </div>
                      <p className="text-gray-600 mb-3">{lesson.description}</p>
                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>{lesson.duration} min</span>
                        </div>
                        {lesson.isPremium && (
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-medium">
                            Premium
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  {!isLocked && (
                    <Button variant="ghost">
                      {lesson.completed ? 'Review' : 'Start'}
                    </Button>
                  )}
                </div>
              </div>
            )
          })
        )}
      </div>
    </div>
  )
}


