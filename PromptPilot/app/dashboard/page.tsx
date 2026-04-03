'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { useRouter } from 'next/navigation'
import { Trophy, Flame, BookOpen, Zap, TrendingUp, Target } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/Button'

export default function DashboardPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [stats, setStats] = useState({
    lessonsCompleted: 0,
    totalXP: 0,
    streak: 0,
    level: 1,
  })

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  useEffect(() => {
    if (user) {
      setStats({
        lessonsCompleted: 0, // TODO: Fetch from API
        totalXP: user.xp,
        streak: user.streak,
        level: user.level,
      })
    }
  }, [user])

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const xpForNextLevel = stats.level * 100
  const xpProgress = (stats.totalXP % 100) / 100

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Welcome back, {user.name}! 👋</h1>
        <p className="text-gray-600">Continue your journey to AI mastery</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary-100 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-primary-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">{stats.totalXP}</span>
          </div>
          <p className="text-sm text-gray-600">Total XP</p>
          <div className="mt-2 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary-600 rounded-full transition-all"
              style={{ width: `${xpProgress * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-1">Level {stats.level} • {xpForNextLevel - (stats.totalXP % 100)} XP to next level</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-orange-100 flex items-center justify-center">
              <Flame className="w-6 h-6 text-orange-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">{stats.streak}</span>
          </div>
          <p className="text-sm text-gray-600">Day Streak</p>
          <p className="text-xs text-gray-500 mt-1">Keep it going! 🔥</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-green-100 flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">{stats.lessonsCompleted}</span>
          </div>
          <p className="text-sm text-gray-600">Lessons Completed</p>
          <p className="text-xs text-gray-500 mt-1">Great progress!</p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center">
              <Target className="w-6 h-6 text-purple-600" />
            </div>
            <span className="text-2xl font-bold text-gray-900">{stats.level}</span>
          </div>
          <p className="text-sm text-gray-600">Current Level</p>
          <p className="text-xs text-gray-500 mt-1">Level up by earning XP</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl p-8 text-white">
          <h2 className="text-2xl font-bold mb-4">Continue Learning</h2>
          <p className="mb-6 text-primary-50">Pick up where you left off and complete your next lesson</p>
          <Link href="/learn">
            <Button variant="secondary" size="lg">
              <BookOpen className="mr-2 w-5 h-5" />
              Start Lesson
            </Button>
          </Link>
        </div>

        <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
          <h2 className="text-2xl font-bold mb-4">Practice Arena</h2>
          <p className="mb-6 text-gray-600">Test your skills with real prompts and get instant AI feedback</p>
          <Link href="/practice">
            <Button size="lg" className="w-full">
              <Zap className="mr-2 w-5 h-5" />
              Practice Now
            </Button>
          </Link>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Recent Activity</h2>
          <Link href="/learn" className="text-primary-600 hover:text-primary-700 font-medium">
            View All
          </Link>
        </div>
        <div className="text-center py-12 text-gray-500">
          <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
          <p>No recent activity</p>
          <p className="text-sm mt-2">Start your first lesson to see your progress here</p>
        </div>
      </div>
    </div>
  )
}


