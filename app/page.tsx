'use client'

import { useState, useEffect } from 'react'
import { supabase, Prompt } from '@/lib/supabase'
import Link from 'next/link'

const categories = ['All', 'Coding', 'Writing', 'Art', 'Business']

export default function Home() {
  const [prompts, setPrompts] = useState<Prompt[]>([])
  const [filteredPrompts, setFilteredPrompts] = useState<Prompt[]>([])
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchPrompts()
  }, [])

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredPrompts(prompts)
    } else {
      setFilteredPrompts(prompts.filter(p => p.category === selectedCategory))
    }
  }, [selectedCategory, prompts])

  const fetchPrompts = async () => {
    const { data, error } = await supabase
      .from('prompts')
      .select('*')
      .order('created_at', { ascending: false })

    if (!error && data) {
      setPrompts(data)
      setFilteredPrompts(data)
    }
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-900">
              🔥 PromptForge
            </h1>
            <p className="text-gray-600">AI Prompts That Actually Work</p>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Buy & Sell Powerful AI Prompts
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Stop wasting hours crafting prompts. Get proven prompts for ChatGPT, Midjourney, 
            coding, writing, and more.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full font-medium transition ${
                selectedCategory === cat
                  ? 'bg-purple-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Prompts Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="text-gray-500">Loading prompts...</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrompts.map(prompt => (
              <PromptCard key={prompt.id} prompt={prompt} />
            ))}
          </div>
        )}

        {filteredPrompts.length === 0 && !loading && (
          <div className="text-center py-12">
            <p className="text-gray-500">No prompts found in this category.</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-gray-400">
              © 2025 PromptForge. Built with ❤️ for AI enthusiasts.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}

function PromptCard({ prompt }: { prompt: Prompt }) {
  return (
    <Link href={`/prompt/${prompt.id}`}>
      <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition cursor-pointer overflow-hidden">
        <div className="p-6">
          <div className="flex justify-between items-start mb-3">
            <span className="inline-block px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
              {prompt.category}
            </span>
            <span className="text-2xl font-bold text-green-600">
              ${prompt.price}
            </span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {prompt.title}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {prompt.description}
          </p>
          <div className="bg-gray-50 rounded-lg p-3 mb-4">
            <p className="text-sm text-gray-500 font-medium mb-1">Preview:</p>
            <p className="text-sm text-gray-700 line-clamp-3">
              {prompt.preview_content}
            </p>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span>{prompt.sales_count} sales</span>
            <span className="text-purple-600 font-medium">View Details →</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
