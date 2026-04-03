import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function POST(req: NextRequest) {
  try {
    const { userPrompt, context } = await req.json()
    
    if (!userPrompt) {
      return NextResponse.json(
        { error: 'Prompt is required' },
        { status: 400 }
      )
    }
    
    if (!process.env.OPENAI_API_KEY) {
      // Return mock feedback if API key is not set
      return NextResponse.json({
        feedback: {
          score: 75,
          clarity: 8,
          specificity: 7,
          creativity: 6,
          suggestions: [
            'Add more specific context about the target audience',
            'Include a desired output format',
            'Specify the tone you want',
          ],
          expertPrompt: `${userPrompt}\n\nPlease provide a detailed response with examples and actionable insights.`,
        },
        aiResponse: 'This is a mock response. Set OPENAI_API_KEY to get real AI feedback.',
      })
    }
    
    // Analyze the prompt
    const analysisPrompt = `Analyze this AI prompt and provide feedback:
    
    User Prompt: "${userPrompt}"
    Context: ${context || 'General use'}
    
    Rate the prompt on:
    1. Clarity (1-10) - Is the task clear?
    2. Specificity (1-10) - Are details specific enough?
    3. Creativity (1-10) - Does it leverage AI capabilities?
    
    Provide:
    - Overall score (0-100)
    - Specific suggestions for improvement
    - An improved "expert" version of the prompt
    
    Format as JSON:
    {
      "score": number,
      "clarity": number,
      "specificity": number,
      "creativity": number,
      "suggestions": string[],
      "expertPrompt": string
    }`
    
    const analysisResponse = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: 'You are an expert at analyzing and improving AI prompts.' },
        { role: 'user', content: analysisPrompt },
      ],
      temperature: 0.7,
    })
    
    const feedbackText = analysisResponse.choices[0]?.message?.content || '{}'
    let feedback
    try {
      feedback = JSON.parse(feedbackText)
    } catch {
      // Fallback if JSON parsing fails
      feedback = {
        score: 70,
        clarity: 7,
        specificity: 7,
        creativity: 6,
        suggestions: ['Improve specificity', 'Add context', 'Define output format'],
        expertPrompt: userPrompt,
      }
    }
    
    // Get AI response to the user's prompt
    const userResponse = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: userPrompt }],
      temperature: 0.7,
      max_tokens: 500,
    })
    
    return NextResponse.json({
      feedback,
      aiResponse: userResponse.choices[0]?.message?.content || '',
    })
  } catch (error) {
    console.error('Feedback error:', error)
    return NextResponse.json(
      { error: 'Failed to get feedback' },
      { status: 500 }
    )
  }
}


