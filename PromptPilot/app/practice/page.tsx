'use client'

import { useState } from 'react'
import { Zap, Sparkles, CheckCircle, XCircle, Loader } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { useAuth } from '@/components/AuthProvider'

interface Feedback {
  score: number
  clarity: number
  specificity: number
  creativity: number
  suggestions: string[]
  expertPrompt: string
}

export default function PracticePage() {
  const { user } = useAuth()
  const [prompt, setPrompt] = useState('')
  const [context, setContext] = useState('')
  const [feedback, setFeedback] = useState<Feedback | null>(null)
  const [aiResponse, setAiResponse] = useState('')
  const [loading, setLoading] = useState(false)
  const [showExpert, setShowExpert] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setFeedback(null)
    setAiResponse('')

    try {
      const response = await fetch('/api/practice/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userPrompt: prompt, context }),
      })

      const data = await response.json()
      setFeedback(data.feedback)
      setAiResponse(data.aiResponse)
    } catch (error) {
      console.error('Error getting feedback:', error)
    } finally {
      setLoading(false)
    }
  }

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600'
    if (score >= 60) return 'text-yellow-600'
    return 'text-red-600'
  }

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return 'bg-green-100'
    if (score >= 60) return 'bg-yellow-100'
    return 'bg-red-100'
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Practice Arena</h1>
        <p className="text-gray-600">Test your prompts and get instant AI feedback</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Input Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-6 h-6 text-primary-600" />
              <h2 className="text-xl font-bold">Write Your Prompt</h2>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="context" className="block text-sm font-medium text-gray-700 mb-2">
                  Context (Optional)
                </label>
                <input
                  id="context"
                  type="text"
                  value={context}
                  onChange={(e) => setContext(e.target.value)}
                  placeholder="e.g., Marketing, Coding, Writing..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">
                  Your Prompt
                </label>
                <textarea
                  id="prompt"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  required
                  rows={8}
                  placeholder="Write your prompt here..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading || !prompt.trim()}>
                {loading ? (
                  <>
                    <Loader className="mr-2 w-5 h-5 animate-spin" />
                    Analyzing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 w-5 h-5" />
                    Get Feedback
                  </>
                )}
              </Button>
            </form>
          </div>

          {/* AI Response */}
          {aiResponse && (
            <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
              <h3 className="text-lg font-bold mb-3">AI Response</h3>
              <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap">
                {aiResponse}
              </div>
            </div>
          )}
        </div>

        {/* Feedback Section */}
        <div className="space-y-6">
          {feedback ? (
            <>
              {/* Score Card */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-bold">Feedback Score</h2>
                  <div className={`px-4 py-2 rounded-full ${getScoreBgColor(feedback.score)}`}>
                    <span className={`text-2xl font-bold ${getScoreColor(feedback.score)}`}>
                      {feedback.score}
                    </span>
                    <span className="text-gray-600 ml-1">/100</span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Clarity</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary-600 rounded-full"
                          style={{ width: `${feedback.clarity * 10}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.clarity}/10</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Specificity</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary-600 rounded-full"
                          style={{ width: `${feedback.specificity * 10}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.specificity}/10</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Creativity</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-primary-600 rounded-full"
                          style={{ width: `${feedback.creativity * 10}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium">{feedback.creativity}/10</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Suggestions */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <h3 className="text-lg font-bold mb-4">Suggestions for Improvement</h3>
                <ul className="space-y-2">
                  {feedback.suggestions.map((suggestion, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">{suggestion}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Expert Prompt */}
              <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold">Expert Version</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowExpert(!showExpert)}
                  >
                    {showExpert ? 'Hide' : 'Show'}
                  </Button>
                </div>
                {showExpert && (
                  <div className="bg-primary-50 rounded-lg p-4 text-sm text-gray-700 whitespace-pre-wrap border border-primary-200">
                    {feedback.expertPrompt}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="bg-white rounded-xl p-12 border border-gray-200 shadow-sm text-center">
              <Sparkles className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p className="text-gray-500">Write a prompt and get instant feedback</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}


