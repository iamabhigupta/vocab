'use client'

import { Header } from '@/components/header'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { Download } from 'lucide-react'

interface Vocabulary {
  id: number
  word: string
  meaning: string
  synonyms: string[]
  antonyms: string[]
  example_sentence: string
}

export default function ExportPage() {
  const [vocabularies, setVocabularies] = useState<Vocabulary[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchVocabularies = async () => {
      try {
        const response = await fetch('/api/vocabularies?published=true')
        if (response.ok) {
          setVocabularies(await response.json())
        }
      } catch (error) {
        console.error('[v0] Failed to fetch vocabularies:', error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchVocabularies()
  }, [])

  const generateMarkdown = () => {
    let markdown = '# Vocabulary List\n\n'

    vocabularies.forEach((vocab, index) => {
      markdown += `## ${index + 1}. ${vocab.word}\n\n`
      markdown += `**Meaning:** ${vocab.meaning}\n\n`

      if (vocab.synonyms && vocab.synonyms.length > 0) {
        markdown += `**Synonyms:** ${vocab.synonyms.join(', ')}\n\n`
      }

      if (vocab.antonyms && vocab.antonyms.length > 0) {
        markdown += `**Antonyms:** ${vocab.antonyms.join(', ')}\n\n`
      }

      if (vocab.example_sentence) {
        markdown += `**Example:** "${vocab.example_sentence}"\n\n`
      }

      markdown += '---\n\n'
    })

    return markdown
  }

  const handleDownload = () => {
    const markdown = generateMarkdown()
    const element = document.createElement('a')
    element.setAttribute(
      'href',
      'data:text/markdown;charset=utf-8,' + encodeURIComponent(markdown)
    )
    element.setAttribute('download', 'vocabulary.md')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black py-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <Link
              href="/"
              className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium"
            >
              ← Back to Learning
            </Link>
          </div>

          <div className="bg-white/5 backdrop-blur-md rounded-xl p-8 border border-white/10">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-3xl font-bold text-white">Export Vocabulary</h1>
                <p className="text-gray-400 text-sm mt-2">
                  Download all vocabulary as Markdown
                </p>
              </div>
              <button
                onClick={handleDownload}
                disabled={vocabularies.length === 0 || isLoading}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 text-white font-medium py-2 px-6 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Download size={20} />
                Download
              </button>
            </div>

            {isLoading ? (
              <div className="text-center text-gray-400">Loading vocabularies...</div>
            ) : vocabularies.length === 0 ? (
              <div className="text-center text-gray-400">
                No vocabularies to export yet.
              </div>
            ) : (
              <div className="space-y-4">
                <div className="text-gray-400 text-sm mb-6">
                  Total: <span className="text-white font-semibold">{vocabularies.length}</span> vocabularies
                </div>

                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {vocabularies.map((vocab) => (
                    <div key={vocab.id} className="bg-white/5 rounded-lg p-4 border border-white/10">
                      <h3 className="text-white font-semibold">{vocab.word}</h3>
                      <p className="text-gray-400 text-sm mt-1">{vocab.meaning}</p>
                      {vocab.example_sentence && (
                        <p className="text-gray-500 text-sm italic mt-2">
                          &ldquo;{vocab.example_sentence}&rdquo;
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </>
  )
}
