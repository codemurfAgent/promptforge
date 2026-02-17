'use client'

import { useState, useEffect } from 'react'
import { supabase, Prompt } from '@/lib/supabase'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'

export default function SuccessPage() {
  const searchParams = useSearchParams()
  const sessionId = searchParams.get('session_id')
  const promptId = searchParams.get('prompt_id')
  
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (promptId) {
      fetchPrompt()
    }
  }, [promptId])

  const fetchPrompt = async () => {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .eq('id', promptId)
      .single()

    if (!error && data) {
      setPrompt(data)
    }
    setLoading(false)
  }

  const copyToClipboard = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt.full_content)
      alert('Prompt copied to clipboard!')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading your purchase...</div>
      </div>
    )
  }

  if (!prompt) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Something went wrong
          </h1>
          <Link href="/" className="text-purple-600 hover:underline">
            ← Back to marketplace
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">
            🔥 PromptForge
          </h1>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Success Banner */}
        <div className="bg-green-100 border-2 border-green-500 rounded-2xl p-8 mb-8">
          <div className="flex items-center gap-4">
            <div className="text-5xl">✅</div>
            <div>
              <h1 className="text-3xl font-bold text-green-900 mb-2">
                Purchase Successful!
              </h1>
              <p className="text-green-800">
                Your prompt has been delivered to your email.
              </p>
            </div>
          </div>
        </div>

        {/* Full Prompt */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="p-8">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {prompt.title}
              </h2>
              <button
                onClick={copyToClipboard}
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition font-medium"
              >
                📋 Copy Prompt
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                📝 Full Prompt:
              </h3>
              <div className="bg-white border-2 border-gray-200 rounded-lg p-4 font-mono text-sm whitespace-pre-wrap text-gray-800">
                {prompt.full_content}
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                💡 Usage Instructions:
              </h3>
              <ol className="list-decimal list-inside space-y-2 text-gray-700">
                <li>Copy the prompt above</li>
                <li>Paste into ChatGPT, Claude, or your preferred AI</li>
                <li>Replace [YOUR INPUT] placeholders with your content</li>
                <li>Generate and refine as needed</li>
              </ol>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h3 className="text-xl font-bold text-gray-900 mb-4">
            What's Next?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href="/"
              className="block p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 transition"
            >
              <p className="font-semibold text-gray-900">Browse More Prompts</p>
              <p className="text-sm text-gray-500">
                Discover more AI tools for your workflow
              </p>
            </Link>
            <a
              href="https://twitter.com/intent/tweet?text=Just%20bought%20an%20awesome%20AI%20prompt%20from%20PromptForge!%20🔥"
              target="_blank"
              rel="noopener noreferrer"
              className="block p-4 border-2 border-gray-200 rounded-lg hover:border-purple-500 transition"
            >
              <p className="font-semibold text-gray-900">Share on Twitter</p>
              <p className="text-sm text-gray-500">
                Help others discover PromptForge
              </p>
            </a>
          </div>
        </div>

        {/* Support */}
        <div className="text-center text-gray-600">
          <p>
            Questions or issues? Email us at{' '}
            <a
              href="mailto:support@promptforge.vibeshow.in"
              className="text-purple-600 hover:underline"
            >
              support@promptforge.vibeshow.in
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
