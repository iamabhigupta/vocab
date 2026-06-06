'use client'

import { useState } from 'react'

interface VocabularyCardProps {
  word: string
  meaning: string
  synonyms: string[]
  antonyms: string[]
  example_sentence: string
}

export function VocabularyCard({
  word,
  meaning,
  synonyms,
  antonyms,
  example_sentence,
}: VocabularyCardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  return (
    <div
      onClick={() => setIsFlipped(!isFlipped)}
      className={`
        w-full max-w-md mx-auto aspect-[3/5] rounded-3xl p-8 cursor-pointer
        transition-all duration-500 flex flex-col justify-center items-center
        text-center border border-white/20 ${
          isFlipped
            ? 'bg-gradient-to-br from-purple-600 to-indigo-700'
            : 'bg-gradient-to-br from-blue-600 to-cyan-500'
        }
        shadow-2xl hover:shadow-3xl transform hover:scale-105 active:scale-95
      `}
    >
      {!isFlipped ? (
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-white">{word}</h1>
          <p className="text-white text-lg opacity-90">Tap to reveal meaning</p>
        </div>
      ) : (
        <div className="space-y-6 text-white">
          <div>
            <h2 className="text-sm font-semibold opacity-75 uppercase tracking-wider">
              Meaning
            </h2>
            <p className="text-lg leading-relaxed mt-2">{meaning}</p>
          </div>

          {synonyms && synonyms.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold opacity-75 uppercase tracking-wider">
                Synonyms
              </h3>
              <p className="text-sm mt-2">{synonyms.join(', ')}</p>
            </div>
          )}

          {antonyms && antonyms.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold opacity-75 uppercase tracking-wider">
                Antonyms
              </h3>
              <p className="text-sm mt-2">{antonyms.join(', ')}</p>
            </div>
          )}

          {example_sentence && (
            <div>
              <h3 className="text-sm font-semibold opacity-75 uppercase tracking-wider">
                Example
              </h3>
              <p className="text-sm italic mt-2">&ldquo;{example_sentence}&rdquo;</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
