'use client'

import { useState, useEffect } from 'react'
import { Search, BookOpen, Star, Download, Filter } from 'lucide-react'
import { Button } from '@/components/ui/Button'

interface Prompt {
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

const categories = [
  'All',
  'Productivity',
  'Marketing',
  'Writing',
  'Coding',
  'Design',
  'Business',
  'Education',
]

export default function LibraryPage() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null)

  useEffect(() => {
    // In a real app, fetch from API
    // For now, we'll use sample data
    const samplePrompts: Prompt[] = [
      {
        id: '1',
        title: 'Professional Email Writer',
        category: 'productivity',
        content: 'Write a professional email to [recipient] about [topic]. Use a [tone] tone and include [specific details].',
        description: 'Generate professional emails quickly with customizable tone and details',
        tags: ['email', 'productivity', 'business'],
        authorId: 'system',
        isPublic: true,
        usageCount: 1250,
        rating: 4.8,
        createdAt: new Date().toISOString(),
      },
      {
        id: '2',
        title: 'Code Review Assistant',
        category: 'coding',
        content: 'Review this code for [language] and provide feedback on: code quality, potential bugs, performance improvements, and best practices.',
        description: 'Get AI-powered code reviews for any programming language',
        tags: ['coding', 'review', 'development'],
        authorId: 'system',
        isPublic: true,
        usageCount: 890,
        rating: 4.9,
        createdAt: new Date().toISOString(),
      },
      {
        id: '3',
        title: 'Blog Post Generator',
        category: 'marketing',
        content: 'Write a blog post about [topic] targeting [audience]. Include an introduction, 3-5 main points with examples, and a conclusion. Use a [tone] tone and aim for [word count] words.',
        description: 'Create engaging blog posts with structure and tone control',
        tags: ['blog', 'marketing', 'content'],
        authorId: 'system',
        isPublic: true,
        usageCount: 2100,
        rating: 4.7,
        createdAt: new Date().toISOString(),
      },
    ]
    setPrompts(samplePrompts)
  }, [])

  const filteredPrompts = prompts.filter(prompt => {
    const matchesCategory = selectedCategory === 'All' || prompt.category === selectedCategory.toLowerCase()
    const matchesSearch = prompt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prompt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         prompt.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Prompt Library</h1>
        <p className="text-gray-600">Browse 1,000+ prompts by category, save your favorites, and share with the community</p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search prompts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          />
        </div>

        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                selectedCategory === category
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Prompts Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPrompts.map((prompt) => (
          <div
            key={prompt.id}
            className="bg-white rounded-xl p-6 border border-gray-200 hover:border-primary-300 hover:shadow-lg transition-all cursor-pointer"
            onClick={() => setSelectedPrompt(prompt)}
          >
            <div className="flex items-start justify-between mb-3">
              <h3 className="text-lg font-bold">{prompt.title}</h3>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="text-sm font-medium">{prompt.rating}</span>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-2">{prompt.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {prompt.tags.slice(0, 3).map((tag, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{prompt.usageCount} uses</span>
              <span className="capitalize">{prompt.category}</span>
            </div>
          </div>
        ))}
      </div>

      {filteredPrompts.length === 0 && (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <p className="text-gray-500">No prompts found</p>
        </div>
      )}

      {/* Prompt Detail Modal */}
      {selectedPrompt && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold mb-2">{selectedPrompt.title}</h2>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span className="capitalize">{selectedPrompt.category}</span>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span>{selectedPrompt.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{selectedPrompt.usageCount} uses</span>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPrompt(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              </div>
              <p className="text-gray-700">{selectedPrompt.description}</p>
            </div>

            <div className="p-6">
              <h3 className="font-bold mb-2">Prompt Template</h3>
              <div className="bg-gray-50 rounded-lg p-4 mb-4 font-mono text-sm whitespace-pre-wrap">
                {selectedPrompt.content}
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {selectedPrompt.tags.map((tag, index) => (
                  <span
                    key={index}
                    className="px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3">
                <Button className="flex-1">
                  <Download className="mr-2 w-4 h-4" />
                  Copy Prompt
                </Button>
                <Button variant="outline">
                  <Star className="w-4 h-4" />
                  Favorite
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

