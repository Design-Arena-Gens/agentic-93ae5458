# AI Art Generator - Instagram

Generate stunning human portraits with AI and automatically upload them to Instagram.

## Features

- 🎨 AI-powered human art generation using DALL-E 3
- 🖼️ Multiple art styles: Realistic, Watercolor, Oil Painting, Sketch, Anime, Pop Art
- 📸 Direct upload to Instagram
- 💾 Download generated images
- ✨ Beautiful, modern UI

## Setup

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` and add your API keys:
- `OPENAI_API_KEY`: Get from https://platform.openai.com/api-keys
- `INSTAGRAM_USER_ID`: Your Instagram Business Account ID
- `INSTAGRAM_ACCESS_TOKEN`: Your Instagram Graph API access token

### Instagram API Setup

To enable Instagram upload:

1. Create a Facebook Developer account
2. Create a new app
3. Add Instagram Graph API
4. Get your Instagram Business Account ID and Access Token
5. Follow: https://developers.facebook.com/docs/instagram-api/getting-started

## Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Deployment

Deploy to Vercel:

```bash
vercel deploy --prod
```

Don't forget to add environment variables in Vercel dashboard.

## Usage

1. Enter a description of the person you want to draw
2. Select an art style
3. Click "Generate Art"
4. Wait 10-20 seconds for AI to create your masterpiece
5. Upload to Instagram or download the image

## Tech Stack

- Next.js 14
- React
- TypeScript
- Tailwind CSS
- OpenAI DALL-E 3
- Instagram Graph API
