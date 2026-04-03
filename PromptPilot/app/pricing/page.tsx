'use client'

import { Check, Sparkles, Zap, Crown } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'

const features = {
  free: [
    'Basic lessons access',
    'Limited daily practice (5 prompts/day)',
    'Community prompt library',
    'Progress tracking',
    'Basic badges',
  ],
  premium: [
    'Unlimited AI practice',
    'Access to all learning paths',
    'Advanced AI feedback',
    'Certification track',
    'Downloadable templates',
    'Priority support',
    'All premium courses',
    'Advanced analytics',
    'Custom challenges',
  ],
}

export default function PricingPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Choose Your Plan</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Start free, upgrade when you're ready to unlock the full power of AI prompting
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
        {/* Free Plan */}
        <div className="bg-white rounded-xl border-2 border-gray-200 p-8">
          <div className="mb-6">
            <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center mb-4">
              <Sparkles className="w-6 h-6 text-gray-600" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Free</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">$0</span>
              <span className="text-gray-600">/month</span>
            </div>
          </div>

          <ul className="space-y-3 mb-8">
            {features.free.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                <span className="text-gray-700">{feature}</span>
              </li>
            ))}
          </ul>

          <Link href="/signup">
            <Button variant="outline" className="w-full">
              Get Started
            </Button>
          </Link>
        </div>

        {/* Premium Plan */}
        <div className="bg-gradient-to-br from-primary-600 to-accent-600 rounded-xl border-2 border-primary-500 p-8 text-white relative">
          <div className="absolute top-0 right-0 bg-primary-700 text-white px-4 py-1 rounded-bl-lg rounded-tr-xl text-sm font-medium">
            Most Popular
          </div>

          <div className="mb-6">
            <div className="w-12 h-12 rounded-lg bg-white/20 flex items-center justify-center mb-4">
              <Crown className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Premium</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold">$9.99</span>
              <span className="text-primary-100">/month</span>
            </div>
            <p className="text-primary-100 text-sm mt-2">or $79/year (save 34%)</p>
          </div>

          <ul className="space-y-3 mb-8">
            {features.premium.map((feature, index) => (
              <li key={index} className="flex items-start gap-3">
                <Check className="w-5 h-5 text-white mt-0.5 flex-shrink-0" />
                <span className="text-white">{feature}</span>
              </li>
            ))}
          </ul>

          <Link href="/signup?plan=premium">
            <Button variant="secondary" className="w-full">
              Upgrade to Premium
            </Button>
          </Link>
        </div>
      </div>

      {/* Course Packs */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">Course Packs</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            {
              title: 'Prompting for Product Managers',
              price: '$9.99',
              description: 'One-time purchase for specialized PM content',
            },
            {
              title: 'Prompting for Designers & Midjourney',
              price: '$12.99',
              description: 'Master image generation and design prompts',
            },
            {
              title: 'Prompting for Coders',
              price: '$9.99',
              description: 'Advanced coding and development prompts',
            },
          ].map((pack, index) => (
            <div key={index} className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-bold mb-2">{pack.title}</h3>
              <p className="text-gray-600 text-sm mb-4">{pack.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold">{pack.price}</span>
                <Button variant="outline" size="sm">
                  Buy Now
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Corporate */}
      <div className="mt-16 bg-gray-50 rounded-xl p-8 text-center">
        <h2 className="text-3xl font-bold mb-4">Corporate Licenses</h2>
        <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
          Train your entire team on AI tools with custom learning paths and team analytics
        </p>
        <Button size="lg">
          Contact Sales
        </Button>
      </div>
    </div>
  )
}


