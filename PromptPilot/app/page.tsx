import Link from 'next/link'
import { ArrowRight, Sparkles, Trophy, BookOpen, Zap, Users } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FeatureCard } from '@/components/FeatureCard'

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              <span>The Duolingo of AI Prompting</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="gradient-text">Master AI</span>
              <br />
              <span className="text-gray-900">One Prompt at a Time</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Learn how to talk to AI systems fluently, in 5 minutes a day.
              Level up your prompt skills and unlock the full power of ChatGPT, Claude, Midjourney, and more.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" className="text-lg px-8 py-6">
                  Start Learning Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="/learn">
                <Button variant="outline" size="lg" className="text-lg px-8 py-6">
                  Explore Courses
                </Button>
              </Link>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>10,000+ Learners</span>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-5 h-5" />
                <span>1,000+ Prompts</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span>5 Min/Day</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Everything You Need to Master AI</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Interactive lessons, real-time feedback, and gamified learning that makes you a prompt expert
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Guided Learning Paths"
              description="Themed courses from ChatGPT Mastery to Midjourney. 3-5 minute daily quests that teach one concept at a time."
            />
            <FeatureCard
              icon={<Zap className="w-8 h-8" />}
              title="Interactive Practice Arena"
              description="Type real prompts and get live AI feedback. Compare your output vs expert prompts and see the difference."
            />
            <FeatureCard
              icon={<Sparkles className="w-8 h-8" />}
              title="AI Coach"
              description="Personalized assistant with custom challenges, daily tips, and feedback summaries to improve your skills."
            />
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Prompt Library"
              description="Browse 1,000+ prompts by category. Save, favorite, and share prompts. Submit your own for the community."
            />
            <FeatureCard
              icon={<Trophy className="w-8 h-8" />}
              title="Gamification"
              description="XP, streaks, badges, and leaderboards. Daily challenges with prizes. Level up like a game."
            />
            <FeatureCard
              icon={<Users className="w-8 h-8" />}
              title="Certification Track"
              description="Earn "Prompt Certified Pro" certification. Showcase your skills with downloadable certificates."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary-600 to-accent-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Ready to Level Up Your AI Skills?
          </h2>
          <p className="text-xl text-primary-50 mb-8">
            Join thousands of learners mastering AI prompting, one prompt at a time.
          </p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              Get Started Free
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}


