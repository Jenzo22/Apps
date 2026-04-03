import { NextRequest, NextResponse } from 'next/server'
import { db, initializeSampleData } from '@/lib/db'

// Initialize sample data on first run
initializeSampleData()

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')

    let prompts = db.prompts.getAll().filter(p => p.isPublic)

    if (category && category !== 'All') {
      prompts = prompts.filter(p => p.category === category.toLowerCase())
    }

    if (search) {
      const searchLower = search.toLowerCase()
      prompts = prompts.filter(p =>
        p.title.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.tags.some(tag => tag.toLowerCase().includes(searchLower))
      )
    }

    return NextResponse.json({ prompts })
  } catch (error) {
    console.error('Error fetching prompts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch prompts' },
      { status: 500 }
    )
  }
}

export async function POST(req: NextRequest) {
  try {
    const { title, category, content, description, tags, authorId } = await req.json()

    if (!title || !category || !content || !authorId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    const prompt = db.prompts.create({
      title,
      category,
      content,
      description: description || '',
      tags: tags || [],
      authorId,
      isPublic: true,
    })

    return NextResponse.json({ prompt })
  } catch (error) {
    console.error('Error creating prompt:', error)
    return NextResponse.json(
      { error: 'Failed to create prompt' },
      { status: 500 }
    )
  }
}


