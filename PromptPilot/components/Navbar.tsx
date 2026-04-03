'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Sparkles, Trophy, BookOpen, User } from 'lucide-react'
import { Button } from './ui/Button'
import { useAuth } from './AuthProvider'

export function Navbar() {
  const pathname = usePathname()
  const { user } = useAuth()
  const isAuthenticated = !!user
  
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">PromptPilot</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-6">
            <Link 
              href="/learn" 
              className={`text-sm font-medium transition-colors ${
                pathname === '/learn' ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Learn
            </Link>
            <Link 
              href="/practice" 
              className={`text-sm font-medium transition-colors ${
                pathname === '/practice' ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Practice
            </Link>
            <Link 
              href="/library" 
              className={`text-sm font-medium transition-colors ${
                pathname === '/library' ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Library
            </Link>
            <Link 
              href="/coach" 
              className={`text-sm font-medium transition-colors ${
                pathname === '/coach' ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Coach
            </Link>
            <Link 
              href="/leaderboard" 
              className={`text-sm font-medium transition-colors ${
                pathname === '/leaderboard' ? 'text-primary-600' : 'text-gray-600 hover:text-primary-600'
              }`}
            >
              Leaderboard
            </Link>
          </div>
          
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <div className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors">
                    <Trophy className="w-5 h-5 text-primary-600" />
                    <span className="text-sm font-medium text-gray-700">XP: {user?.xp || 0}</span>
                  </div>
                </Link>
                <Link href="/profile">
                  <div className="w-8 h-8 rounded-full bg-primary-100 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary-600" />
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost">Log In</Button>
                </Link>
                <Link href="/signup">
                  <Button>Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

