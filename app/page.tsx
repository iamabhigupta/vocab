import { Header } from '@/components/header'
import { SwipeContainer } from '@/components/swipe-container'

export const metadata = {
  title: 'VocabCards - Learn Vocabulary',
  description: 'Swipeable vocabulary flashcards for language learning',
}

export const revalidate = 0

async function getVocabularies() {
  try {
    // Use relative URL for server-side fetch which will work on both local and production
    const response = await fetch('/api/vocabularies?published=true', {
      cache: 'no-store',
      next: { revalidate: 0 }
    })
    if (!response.ok) {
      console.error('[v0] API response not ok:', response.status)
      return []
    }
    const data = await response.json()
    console.log('[v0] Vocabularies fetched:', data?.length || 0)
    return data
  } catch (error) {
    console.error('[v0] Failed to fetch vocabularies:', error)
    return []
  }
}

export default async function Home() {
  const vocabularies = await getVocabularies()

  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
        <SwipeContainer vocabularies={vocabularies} />
      </main>
    </>
  )
}
