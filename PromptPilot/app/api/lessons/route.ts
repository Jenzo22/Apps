import { NextRequest, NextResponse } from 'next/server'
import { db, initializeSampleData } from '@/lib/db'

// Initialize sample data on first run
initializeSampleData()

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const courseId = searchParams.get('courseId')

    if (courseId) {
      const lessons = db.lessons.findByCourse(courseId)
      return NextResponse.json({ lessons })
    }

    const allLessons = db.lessons.getAll()
    return NextResponse.json({ lessons: allLessons })
  } catch (error) {
    console.error('Error fetching lessons:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lessons' },
      { status: 500 }
    )
  }
}


