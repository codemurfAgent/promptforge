'use client'

import { useState, useEffect } from 'react'
import { supabase, Prompt } from '@/lib/supabase'
import { useParams } from 'next/navigation'
import Link from 'next/link'

export default function PromptDetailPage() {
  const params = useParams()
  const [prompt, setPrompt] = useState<Prompt | null>(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState('')
  const [purchasing, setPurchasing] = useState(false)

  useEffect(() => {
    fetchPrompt()
  }, [params.id])

  const fetchPrompt = async () => {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .eq('id', params.id)
      .single()

    if (!error && data) {
      setPrompt(data)
    }
    setLoading(false)
  }

  const handlePurchase = async () => {
    if (!email || !prompt) return

    setPurchasing(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          promptId: prompt.id,
          buyerEmail: email,
        }),
      })

      const data = await response.json()
      
      if (data.url) {
        window.location.href = data.url
      } else {
        alert('Failed to create checkout session')
      }
    } catch (error) {
      console.error('Purchase error:', error)
      alert('Failed to process purchase')
    } finally {
      setPurchasing(false)
    }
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
              disabled={!email || purchasing}
              className={`w-full py-4 rounded-lg font-semibold text-white transition ${
                email && !purchasing
                  ? 'bg-purple-600 hover:bg-purple-700'
                  : 'bg-gray-400 cursor-not-allowed'
              }`}
            >
              {purchasing ? 'Processing...' : `Buy Now - $${prompt.price}`}
            </button>

            <div className="text-center text-sm text-gray-500">
              <p>🔒 Secure payment via Stripe</p>
              <p>Instant delivery to your email</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
