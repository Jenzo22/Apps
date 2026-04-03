'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { Trophy, Flame, Target, Crown, Settings } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

export default function ProfilePage() {
  const { user, loading, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
    }
  }, [user, loading, router])

  if (loading || !user) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const levelProgress = (user.xp % 100) / 100
  const xpForNextLevel = 100

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account and view your progress</p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {/* Profile Card */}
        <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center text-3xl font-bold text-white mb-4 mx-auto">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <h2 className="text-2xl font-bold text-center mb-2">{user.name}</h2>
          <p className="text-gray-600 text-center mb-4">{user.email}</p>
          {user.isPremium ? (
            <div className="flex items-center justify-center gap-2 px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              <Crown className="w-4 h-4" />
              <span>Premium Member</span>
            </div>
          ) : (
            <Link href="/pricing" className="block">
              <Button variant="outline" className="w-full">
                Upgrade to Premium
              </Button>
            </Link>
          )}
        </div>

        {/* Stats */}
        <div className="md:col-span-2 space-y-4">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Trophy className="w-6 h-6 text-primary-600" />
                <div>
                  <p className="text-sm text-gray-600">Total XP</p>
                  <p className="text-2xl font-bold">{user.xp.toLocaleString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Level</p>
                <p className="text-2xl font-bold">{user.level}</p>
              </div>
            </div>
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-600 rounded-full transition-all"
                style={{ width: `${levelProgress * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {xpForNextLevel - (user.xp % 100)} XP to Level {user.level + 1}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-5 h-5 text-orange-600" />
                <p className="text-sm text-gray-600">Streak</p>
              </div>
              <p className="text-3xl font-bold">{user.streak}</p>
              <p className="text-xs text-gray-500">days</p>
            </div>

            <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm">
              <div className="flex items-center gap-2 mb-2">
                <Target className="w-5 h-5 text-green-600" />
                <p className="text-sm text-gray-600">Lessons</p>
              </div>
              <p className="text-3xl font-bold">0</p>
              <p className="text-xs text-gray-500">completed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Settings */}
      <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Settings className="w-5 h-5 text-gray-600" />
          <h2 className="text-xl font-bold">Settings</h2>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-gray-600">Receive updates about your progress</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Daily Reminders</p>
              <p className="text-sm text-gray-600">Get reminded to practice daily</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-4">
        <Link href="/dashboard" className="flex-1">
          <Button variant="outline" className="w-full">
            Back to Dashboard
          </Button>
        </Link>
        <Button 
          variant="outline" 
          className="flex-1"
          onClick={() => {
            logout()
            router.push('/')
          }}
        >
          Log Out
        </Button>
      </div>
    </div>
  )
}


