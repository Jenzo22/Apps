'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/components/AuthProvider'

interface Lesson {
  id: string
  title: string
  description: string
  content: string
  examples: Array<{ prompt: string; explanation: string }>
  duration: number
}

export default function LessonPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const courseId = params.courseId as string
  const lessonId = params.lessonId as string
  const [lesson, setLesson] = useState<Lesson | null>(null)
  const [completed, setCompleted] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/lessons?courseId=${courseId}`)
      .then(res => res.json())
      .then(data => {
        const foundLesson = data.lessons.find((l: any) => l.id === lessonId)
        if (foundLesson) {
          setLesson(foundLesson)
        }
        setLoading(false)
      })
  }, [courseId, lessonId])

  const handleComplete = async () => {
    if (!user || !lesson) return

    const xpEarned = 50 // Base XP for completing a lesson
    const response = await fetch('/api/progress', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        userId: user.id,
        lessonId: lesson.id,
        completed: true,
        xpEarned,
      }),
    })

    if (response.ok) {
      setCompleted(true)
      // Refresh user data
      window.location.reload()
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">Loading lesson...</div>
      </div>
    )
  }

  if (!lesson) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <p className="text-gray-500 mb-4">Lesson not found</p>
          <Link href={`/learn/${courseId}`}>
            <Button>Back to Course</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link 
        href={`/learn/${courseId}`} 
        className="inline-flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>Back to Course</span>
      </Link>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-6">
        <div className="mb-6">
          <h1 className="text-4xl font-bold mb-4">{lesson.title}</h1>
          <p className="text-xl text-gray-600">{lesson.description}</p>
        </div>

        <div className="prose max-w-none mb-8">
          <div className="bg-gray-50 rounded-lg p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">What You'll Learn</h2>
            <div className="text-gray-700 whitespace-pre-wrap">{lesson.content}</div>
          </div>

          {lesson.examples && lesson.examples.length > 0 && (
            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4">Examples</h2>
              <div className="space-y-6">
                {lesson.examples.map((example, index) => (
                  <div key={index} className="border-l-4 border-primary-500 pl-4">
                    <div className="bg-primary-50 rounded-lg p-4 mb-2">
                      <p className="font-medium text-primary-900 mb-2">Example Prompt:</p>
                      <p className="text-gray-700 font-mono text-sm">{example.prompt}</p>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="font-medium text-gray-900 mb-2">Explanation:</p>
                      <p className="text-gray-700 text-sm">{example.explanation}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {completed ? (
          <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-green-900 mb-2">Lesson Completed! 🎉</h3>
            <p className="text-green-700 mb-4">You earned 50 XP!</p>
            <div className="flex gap-4 justify-center">
              <Link href={`/learn/${courseId}`}>
                <Button variant="outline">Back to Course</Button>
              </Link>
              <Button onClick={() => router.push('/learn')}>
                Continue Learning
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex gap-4">
            <Button onClick={handleComplete} className="flex-1" size="lg">
              <CheckCircle className="mr-2 w-5 h-5" />
              Mark as Complete
            </Button>
            <Link href={`/learn/${courseId}`}>
              <Button variant="outline" size="lg">
                <ArrowLeft className="mr-2 w-5 h-5" />
                Back
              </Button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}


