'use client'

import { useState } from 'react'
import { Sparkles, Target, Lightbulb, TrendingUp, Award } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/components/AuthProvider'

interface Challenge {
  id: string
  title: string
  description: string
  difficulty: 'easy' | 'medium' | 'hard'
  xpReward: number
  category: string
}

const dailyChallenges: Challenge[] = [
  {
    id: '1',
    title: 'Press Release Pro',
    description: 'Write a prompt that produces a press release in 100 words or less',
    difficulty: 'medium',
    xpReward: 50,
    category: 'Writing',
  },
  {
    id: '2',
    title: 'Code Explainer',
    description: 'Create a prompt that explains complex code in simple terms',
    difficulty: 'easy',
    xpReward: 30,
    category: 'Coding',
  },
  {
    id: '3',
    title: 'Marketing Magic',
    description: 'Design a prompt that generates compelling social media captions',
    difficulty: 'medium',
    xpReward: 50,
    category: 'Marketing',
  },
]

const tips = [
  {
    title: 'Chain-of-Thought Prompting',
    content: 'Ask AI to show its reasoning step-by-step. This improves accuracy for complex problems.',
    category: 'Technique',
  },
  {
    title: 'Role-Based Prompting',
    content: 'Assign a role to AI (e.g., "You are a marketing expert") for more contextual responses.',
    category: 'Strategy',
  },
  {
    title: 'Output Formatting',
    content: 'Specify the exact format you want (JSON, bullet points, tables) for better results.',
    category: 'Tip',
  },
]

export default function CoachPage() {
  const { user } = useAuth()
  const [selectedChallenge, setSelectedChallenge] = useState<Challenge | null>(null)

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy':
        return 'bg-green-100 text-green-700'
      case 'medium':
        return 'bg-yellow-100 text-yellow-700'
      case 'hard':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-primary-600 to-accent-600 flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold">AI Coach</h1>
            <p className="text-gray-600">Your personalized AI learning assistant</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Daily Challenges */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-6">
              <Target className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold">Daily Challenges</h2>
            </div>

            <div className="space-y-4">
              {dailyChallenges.map((challenge) => (
                <div
                  key={challenge.id}
                  className="p-4 border border-gray-200 rounded-lg hover:border-primary-300 hover:shadow-md transition-all cursor-pointer"
                  onClick={() => setSelectedChallenge(challenge)}
                >
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-bold">{challenge.title}</h3>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(challenge.difficulty)}`}>
                      {challenge.difficulty}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{challenge.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500">{challenge.category}</span>
                    <div className="flex items-center gap-1 text-primary-600">
                      <Award className="w-4 h-4" />
                      <span className="text-sm font-medium">+{challenge.xpReward} XP</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progress Summary */}
          {user && (
            <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">Your Progress</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span>Current Level</span>
                  <span className="text-2xl font-bold">Level {user.level}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Total XP</span>
                  <span className="text-2xl font-bold">{user.xp.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Streak</span>
                  <span className="text-2xl font-bold">{user.streak} days 🔥</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Tips & Feedback */}
        <div className="space-y-6">
          {/* AI Trick of the Day */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Lightbulb className="w-6 h-6 text-yellow-500" />
              <h2 className="text-2xl font-bold">AI Trick of the Day</h2>
            </div>
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-lg p-4 border border-yellow-200">
              <h3 className="font-bold mb-2">{tips[0].title}</h3>
              <p className="text-gray-700">{tips[0].content}</p>
            </div>
          </div>

          {/* More Tips */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-6 h-6 text-primary-600" />
              <h2 className="text-2xl font-bold">Improvement Tips</h2>
            </div>
            <div className="space-y-4">
              {tips.slice(1).map((tip, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded">
                      {tip.category}
                    </span>
                  </div>
                  <h4 className="font-bold mb-1">{tip.title}</h4>
                  <p className="text-sm text-gray-600">{tip.content}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Feedback Summary */}
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Your Feedback Summary</h2>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium">Clarity</span>
                <span className="text-sm text-green-700 font-bold">Good</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                <span className="text-sm font-medium">Specificity</span>
                <span className="text-sm text-yellow-700 font-bold">Needs Work</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm font-medium">Creativity</span>
                <span className="text-sm text-green-700 font-bold">Excellent</span>
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Based on your recent practice sessions. Try adding more specific context to improve your prompts.
            </p>
          </div>
        </div>
      </div>

      {/* Challenge Modal */}
      {selectedChallenge && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold mb-2">{selectedChallenge.title}</h2>
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-1 rounded text-xs font-medium ${getDifficultyColor(selectedChallenge.difficulty)}`}>
                    {selectedChallenge.difficulty}
                  </span>
                  <span className="text-sm text-gray-600">{selectedChallenge.category}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedChallenge(null)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <p className="text-gray-700 mb-6">{selectedChallenge.description}</p>

            <div className="bg-primary-50 rounded-lg p-4 mb-6">
              <p className="text-sm font-medium text-primary-900 mb-2">Reward:</p>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-primary-600" />
                <span className="font-bold text-primary-700">+{selectedChallenge.xpReward} XP</span>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                className="flex-1"
                onClick={() => {
                  window.location.href = '/practice'
                }}
              >
                Start Challenge
              </Button>
              <Button
                variant="outline"
                onClick={() => setSelectedChallenge(null)}
              >
                Cancel
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


