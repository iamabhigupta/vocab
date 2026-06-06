'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'

export function AdminForm() {
  const [isLoading, setIsLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [isError, setIsError] = useState(false)

  const [formData, setFormData] = useState({
    word: '',
    meaning: '',
    synonyms: '',
    antonyms: '',
    example_sentence: '',
    is_published: true,
  })

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]:
        type === 'checkbox' ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setMessage('')
    setIsError(false)

    try {
      const response = await fetch('/api/vocabularies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          word: formData.word.trim(),
          meaning: formData.meaning.trim(),
          synonyms: formData.synonyms
            .split(',')
            .map((s) => s.trim())
            .filter((s) => s),
          antonyms: formData.antonyms
            .split(',')
            .map((a) => a.trim())
            .filter((a) => a),
          example_sentence: formData.example_sentence.trim(),
          is_published: formData.is_published,
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.message || 'Failed to publish vocabulary')
      }

      setMessage('Vocabulary published successfully!')
      setFormData({
        word: '',
        meaning: '',
        synonyms: '',
        antonyms: '',
        example_sentence: '',
        is_published: true,
      })
    } catch (error) {
      setIsError(true)
      setMessage(
        error instanceof Error ? error.message : 'Failed to publish vocabulary'
      )
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label
          htmlFor="word"
          className="block text-sm font-medium text-white mb-2"
        >
          Word
        </label>
        <input
          type="text"
          id="word"
          name="word"
          value={formData.word}
          onChange={handleChange}
          placeholder="e.g., Prudent"
          required
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="meaning"
          className="block text-sm font-medium text-white mb-2"
        >
          Meaning
        </label>
        <textarea
          id="meaning"
          name="meaning"
          value={formData.meaning}
          onChange={handleChange}
          placeholder="Careful and wise in making decisions"
          required
          rows={3}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="synonyms"
          className="block text-sm font-medium text-white mb-2"
        >
          Synonyms (comma-separated)
        </label>
        <input
          type="text"
          id="synonyms"
          name="synonyms"
          value={formData.synonyms}
          onChange={handleChange}
          placeholder="Sensible, Wise, Judicious"
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="antonyms"
          className="block text-sm font-medium text-white mb-2"
        >
          Antonyms (comma-separated)
        </label>
        <input
          type="text"
          id="antonyms"
          name="antonyms"
          value={formData.antonyms}
          onChange={handleChange}
          placeholder="Careless, Reckless"
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="example_sentence"
          className="block text-sm font-medium text-white mb-2"
        >
          Example Sentence
        </label>
        <textarea
          id="example_sentence"
          name="example_sentence"
          value={formData.example_sentence}
          onChange={handleChange}
          placeholder="The RBI took a prudent decision to control inflation."
          rows={3}
          className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        />
      </div>

      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id="is_published"
          name="is_published"
          checked={formData.is_published}
          onChange={handleChange}
          className="w-4 h-4 rounded border-slate-600 text-blue-500 focus:ring-blue-500"
        />
        <label htmlFor="is_published" className="text-sm text-white font-medium">
          Publish immediately
        </label>
      </div>

      {message && (
        <div
          className={`p-4 rounded-lg text-sm ${
            isError
              ? 'bg-red-900/30 text-red-300 border border-red-700'
              : 'bg-green-900/30 text-green-300 border border-green-700'
          }`}
        >
          {message}
        </div>
      )}

      <Button
        type="submit"
        disabled={isLoading}
        className="w-full"
      >
        {isLoading ? 'Publishing...' : 'Publish Vocabulary'}
      </Button>
    </form>
  )
}
