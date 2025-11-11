import { NextRequest, NextResponse } from 'next/server'
import axios from 'axios'

export async function POST(request: NextRequest) {
  try {
    const { imageUrl, caption } = await request.json()

    if (!imageUrl) {
      return NextResponse.json({ error: 'Image URL is required' }, { status: 400 })
    }

    // Instagram Graph API credentials
    const INSTAGRAM_USER_ID = process.env.INSTAGRAM_USER_ID
    const INSTAGRAM_ACCESS_TOKEN = process.env.INSTAGRAM_ACCESS_TOKEN

    if (!INSTAGRAM_USER_ID || !INSTAGRAM_ACCESS_TOKEN) {
      return NextResponse.json(
        {
          error: 'Instagram API not configured. Please set INSTAGRAM_USER_ID and INSTAGRAM_ACCESS_TOKEN environment variables.',
          info: 'Visit https://developers.facebook.com/docs/instagram-api/getting-started to set up Instagram API',
        },
        { status: 400 }
      )
    }

    // Step 1: Create media container
    const createContainerResponse = await axios.post(
      `https://graph.facebook.com/v18.0/${INSTAGRAM_USER_ID}/media`,
      {
        image_url: imageUrl,
        caption: caption || 'AI Generated Art',
        access_token: INSTAGRAM_ACCESS_TOKEN,
      }
    )

    const creationId = createContainerResponse.data.id

    // Step 2: Publish the media
    const publishResponse = await axios.post(
      `https://graph.facebook.com/v18.0/${INSTAGRAM_USER_ID}/media_publish`,
      {
        creation_id: creationId,
        access_token: INSTAGRAM_ACCESS_TOKEN,
      }
    )

    return NextResponse.json({
      success: true,
      mediaId: publishResponse.data.id,
      message: 'Successfully uploaded to Instagram!',
    })
  } catch (error: any) {
    console.error('Instagram upload error:', error.response?.data || error.message)

    if (error.response?.data?.error) {
      return NextResponse.json(
        {
          error: error.response.data.error.message || 'Failed to upload to Instagram',
          details: error.response.data.error,
        },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to upload to Instagram. Please check your API credentials.' },
      { status: 500 }
    )
  }
}
