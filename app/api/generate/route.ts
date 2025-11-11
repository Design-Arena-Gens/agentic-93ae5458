import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'

export async function POST(request: NextRequest) {
  try {
    const { prompt, style } = await request.json()

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 })
    }

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY || '',
    })

    // Style-specific prompt enhancements
    const stylePrompts: Record<string, string> = {
      realistic: 'ultra-realistic, high detail portrait photograph, professional lighting, 8k quality',
      watercolor: 'beautiful watercolor painting, soft colors, artistic brush strokes, traditional art',
      oil: 'classical oil painting, rich colors, textured canvas, masterpiece quality',
      sketch: 'detailed pencil sketch, graphite drawing, artistic lines, black and white',
      anime: 'anime style illustration, vibrant colors, manga art, detailed anime character',
      'pop-art': 'pop art style, bold colors, Andy Warhol inspired, modern art aesthetic',
    }

    const styleEnhancement = stylePrompts[style] || stylePrompts.realistic
    const enhancedPrompt = `${prompt}, ${styleEnhancement}, portrait of a person, human figure, face visible`

    // Generate image using DALL-E
    const response = await openai.images.generate({
      model: 'dall-e-3',
      prompt: enhancedPrompt,
      n: 1,
      size: '1024x1024',
      quality: 'hd',
    })

    const imageUrl = response.data?.[0]?.url

    if (!imageUrl) {
      throw new Error('No image generated')
    }

    return NextResponse.json({ imageUrl })
  } catch (error: any) {
    console.error('Generation error:', error)

    if (error.code === 'content_policy_violation') {
      return NextResponse.json(
        { error: 'Your prompt was flagged by content policy. Please try a different description.' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error.message || 'Failed to generate image' },
      { status: 500 }
    )
  }
}
