'use client'

import { useState, useEffect, useRef } from 'react'
import { VocabularyCard } from './vocabulary-card'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Vocabulary {
  id: number
  word: string
  meaning: string
  synonyms: string[]
  antonyms: string[]
  example_sentence: string
}

interface SwipeContainerProps {
  vocabularies: Vocabulary[]
}

export function SwipeContainer({ vocabularies }: SwipeContainerProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [touchStart, setTouchStart] = useState(0)
  const [shuffled, setShuffled] = useState<Vocabulary[]>([])

  // Shuffle on mount
  useEffect(() => {
    if (vocabularies.length > 0) {
      const shuffledList = [...vocabularies].sort(() => Math.random() - 0.5)
      setShuffled(shuffledList)
    }
  }, [vocabularies])

  const handleNext = () => {
    if (shuffled.length === 0) return
    setCurrentIndex((prev) => (prev + 1) % shuffled.length)
  }

  const handlePrev = () => {
    if (shuffled.length === 0) return
    setCurrentIndex((prev) => (prev - 1 + shuffled.length) % shuffled.length)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [shuffled.length])

  // Touch handling
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart) return

    const touchEnd = e.changedTouches[0].clientX
    const diff = touchStart - touchEnd

    if (Math.abs(diff) > 50) {
      if (diff > 0) handleNext()
      else handlePrev()
    }
  }

  if (shuffled.length === 0) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 px-4">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold text-white">No vocabularies yet</h1>
          <p className="text-slate-400 text-lg">Publish some vocabularies to get started!</p>
          <div className="pt-4">
            <p className="text-slate-500 text-sm">Go to <span className="text-blue-400 font-semibold">Publish</span> to add your first vocabulary</p>
          </div>
        </div>
      </div>
    )
  }

  const current = shuffled[currentIndex]

  return (
    <div
      className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center px-4 py-8"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Card */}
      <div className="flex-1 flex items-center justify-center w-full max-w-2xl">
        <VocabularyCard
          word={current.word}
          meaning={current.meaning}
          synonyms={current.synonyms || []}
          antonyms={current.antonyms || []}
          example_sentence={current.example_sentence}
        />
      </div>

      {/* Navigation */}
      <div className="w-full flex items-center justify-center gap-8 mt-12 px-4 pb-8">
        <button
          onClick={handlePrev}
          className="p-3 rounded-full bg-slate-800 hover:bg-blue-600 text-white transition-all duration-200 hover:scale-110 active:scale-95"
          aria-label="Previous card"
        >
          <ChevronLeft size={28} />
        </button>

        <div className="text-center min-w-[100px]">
          <p className="text-white text-sm font-medium">
            <span className="text-xl font-bold text-blue-400">{currentIndex + 1}</span>
            <span className="text-slate-500"> / {shuffled.length}</span>
          </p>
        </div>

        <button
          onClick={handleNext}
          className="p-3 rounded-full bg-slate-800 hover:bg-blue-600 text-white transition-all duration-200 hover:scale-110 active:scale-95"
          aria-label="Next card"
        >
          <ChevronRight size={28} />
        </button>
      </div>

      {/* Instructions */}
      <div className="text-center text-slate-400 text-sm space-y-1 pb-4">
        <p className="font-medium">← Swipe / Arrow Keys →</p>
        <p className="text-slate-500">Tap card to flip</p>
      </div>
    </div>
  )
}
