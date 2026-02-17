'use client'

import { useState, useEffect } from 'react'
import { getPrompt, type Prompt } from '@/lib/localStorage'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function PromptDetailPage() {
  const params = useParams()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')

  useEffect(() => {
    fetchPrompt()
  }, [params.id])

  const fetchPrompt = () => {
    const data = getPrompt(params.id as string)
    if (data) {
      setPrompt(data)
    }
    setLoading(false)
  }

  const handlePurchase = () => {
    if (!email || !prompt) {
      alert('Please enter your email')
      return
    }

    // Redirect to PayPal
    const paypalUrl = `https://paypal.me/codemurfagent/${prompt.price}`
    window.open(paypalUrl, '_blank')

    // Show success message
    alert(`Thank you! After payment, email us at devin@promptforge.io with your PayPal email and we'll send the full prompt to ${email}`)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  if (!prompt) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Prompt not found</h1>
          <Link href="/" className="text-purple-600 hover:underline">
            ← Back to marketplace
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <Link href="/" className="text-purple-600 hover:underline">
            ← Back to marketplace
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        {/* Prompt Header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
          <div className="p-8">
            <div className="flex justify-between items-start mb-4">
              <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                {prompt.category}
              </span>
              <div className="text-right">
                <p className="text-4xl font-bold text-green-600">${prompt.price}</p>
                <p className="text-sm text-gray-500">{prompt.sales_count} sales</p>
              </div>
            </div>

            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {prompt.title}
            </h1>

            <p className="text-lg text-gray-600 mb-6">
              {prompt.description}
            </p>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                👀 Preview (first 20%):
              </h3>
              <p className="text-gray-700 whitespace-pre-wrap">
                {prompt.preview_content}
              </p>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                🔒 Full prompt includes:
              </h3>
              <ul className="space-y-2 text-gray-700">
                <li>✓ Complete prompt with all parameters</li>
                <li>✓ Usage instructions and best practices</li>
                <li>✓ Example inputs and outputs</li>
                <li>✓ Lifetime access</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Purchase Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 sticky top-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Buy This Prompt
          </h2>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Your Email (for delivery)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <button
              onClick={handlePurchase}
              className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition"
            >
              Buy Now - ${prompt.price} (PayPal)
            </button>

            <div className="text-center text-sm text-gray-500">
              <p>🔒 Secure payment via PayPal</p>
              <p>Instant delivery to your email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
