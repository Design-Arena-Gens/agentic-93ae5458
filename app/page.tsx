'use client'

import { useState } from 'react'
import Image from 'next/image'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [style, setStyle] = useState('realistic')
  const [loading, setLoading] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const styles = [
    { value: 'realistic', label: 'Realistic Portrait', emoji: '🎨' },
    { value: 'watercolor', label: 'Watercolor', emoji: '🖌️' },
    { value: 'oil', label: 'Oil Painting', emoji: '🖼️' },
    { value: 'sketch', label: 'Pencil Sketch', emoji: '✏️' },
    { value: 'anime', label: 'Anime Style', emoji: '🎭' },
    { value: 'pop-art', label: 'Pop Art', emoji: '🎪' },
  ]

  const suggestions = [
    'A young woman with flowing hair in the wind',
    'An elderly wise man with a gentle smile',
    'A child laughing joyfully',
    'A dancer mid-performance',
    'A musician playing violin',
    'A person meditating peacefully',
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description')
      return
    }

    setLoading(true)
    setError(null)
    setGeneratedImage(null)
    setUploadSuccess(false)

    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate image')
      }

      setGeneratedImage(data.imageUrl)
    } catch (err: any) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  const handleUploadToInstagram = async () => {
    if (!generatedImage) return

    setUploading(true)
    setError(null)

    try {
      const response = await fetch('/api/upload-instagram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ imageUrl: generatedImage, caption: prompt }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to upload to Instagram')
      }

      setUploadSuccess(true)
    } catch (err: any) {
      setError(err.message || 'Failed to upload')
    } finally {
      setUploading(false)
    }
  }

  return (
    <main className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 mb-4">
          AI Art Generator
        </h1>
        <p className="text-gray-600 text-lg">
          Create stunning human portraits with AI and share to Instagram
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left Panel - Input */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Describe the person you want to draw
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="E.g., A beautiful woman with long brown hair, smiling, wearing a red dress..."
              className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none resize-none h-32"
            />

            <div className="mt-4">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Art Style
              </label>
              <div className="grid grid-cols-2 gap-3">
                {styles.map((s) => (
                  <button
                    key={s.value}
                    onClick={() => setStyle(s.value)}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      style === s.value
                        ? 'border-purple-500 bg-purple-50'
                        : 'border-gray-200 hover:border-purple-300'
                    }`}
                  >
                    <span className="text-2xl">{s.emoji}</span>
                    <div className="text-sm font-medium mt-1">{s.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={loading}
              className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 rounded-xl hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center">
                  <svg className="animate-spin h-5 w-5 mr-3" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Generating...
                </span>
              ) : (
                '✨ Generate Art'
              )}
            </button>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-6">
            <h3 className="font-semibold text-gray-700 mb-3">💡 Suggestions</h3>
            <div className="space-y-2">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setPrompt(suggestion)}
                  className="w-full text-left p-3 rounded-lg bg-gray-50 hover:bg-purple-50 hover:text-purple-700 transition-all text-sm"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Output */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 min-h-[500px] flex flex-col items-center justify-center">
            {error && (
              <div className="w-full bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}

            {!generatedImage && !loading && (
              <div className="text-center">
                <div className="text-6xl mb-4">🎨</div>
                <p className="text-gray-400">Your generated art will appear here</p>
              </div>
            )}

            {loading && (
              <div className="text-center">
                <div className="animate-pulse">
                  <div className="text-6xl mb-4">✨</div>
                  <p className="text-gray-600 font-medium">Creating your masterpiece...</p>
                  <p className="text-gray-400 text-sm mt-2">This may take 10-20 seconds</p>
                </div>
              </div>
            )}

            {generatedImage && (
              <div className="w-full space-y-4">
                <div className="relative w-full aspect-square rounded-xl overflow-hidden">
                  <img
                    src={generatedImage}
                    alt="Generated art"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-3">
                  <button
                    onClick={handleUploadToInstagram}
                    disabled={uploading}
                    className="w-full bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 text-white font-semibold py-3 rounded-xl hover:shadow-lg transition-all disabled:opacity-50"
                  >
                    {uploading ? 'Uploading...' : '📸 Upload to Instagram'}
                  </button>

                  {uploadSuccess && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg text-center">
                      ✓ Successfully uploaded to Instagram!
                    </div>
                  )}

                  <a
                    href={generatedImage}
                    download="ai-art.png"
                    className="block w-full text-center bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 rounded-xl transition-all"
                  >
                    💾 Download Image
                  </a>

                  <button
                    onClick={() => {
                      setGeneratedImage(null)
                      setUploadSuccess(false)
                    }}
                    className="w-full text-center text-gray-500 hover:text-gray-700 py-2"
                  >
                    Generate Another
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Info Footer */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <p>⚠️ Note: Instagram upload requires API credentials. Configure your Instagram API keys in environment variables.</p>
      </div>
    </main>
  )
}
