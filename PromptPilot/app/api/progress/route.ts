import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(req: NextRequest) {
  try {
    const { userId, lessonId, completed, xpEarned } = await req.json()

    if (!userId || !lessonId) {
      return NextResponse.json(
        { error: 'Missing userId or lessonId' },
        { status: 400 }
      )
    }

    const progress = db.progress.update(userId, lessonId, {
      completed: completed || false,
      xpEarned: xpEarned || 0,
      completedAt: completed ? new Date().toISOString() : null,
      attempts: (db.progress.findByLesson(userId, lessonId)?.attempts || 0) + 1,
    })

    // Update user XP
    if (xpEarned && xpEarned > 0) {
      const user = db.users.findById(userId)
      if (user) {
        const newXP = user.xp + xpEarned
        const newLevel = Math.floor(newXP / 100) + 1
        db.users.update(userId, {
          xp: newXP,
          level: newLevel,
        })
      }
    }

    return NextResponse.json({ progress })
  } catch (error) {
    console.error('Error updating progress:', error)
    return NextResponse.json(
      { error: 'Failed to update progress' },
      { status: 500 }
    )
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'Missing userId' },
        { status: 400 }
      )
    }

    const progress = db.progress.findByUser(userId)
    return NextResponse.json({ progress })
  } catch (error) {
    console.error('Error fetching progress:', error)
    return NextResponse.json(
      { error: 'Failed to fetch progress' },
      { status: 500 }
    )
  }
}


