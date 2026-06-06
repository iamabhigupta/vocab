import { Header } from '@/components/header'
import { AdminForm } from '@/components/admin-form'
import Link from 'next/link'

export const metadata = {
  title: 'Publish Vocabulary',
  description: 'Add new vocabulary words',
}

export default function AdminPublishPage() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 py-12 px-4">
        <div className="max-w-md mx-auto">
          <div className="mb-8">
            <Link
              href="/"
              className="text-blue-400 hover:text-blue-300 transition-colors text-sm font-medium inline-flex items-center"
            >
              ← Back to Learning
            </Link>
          </div>

          <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 border border-slate-700">
            <h1 className="text-3xl font-bold text-white mb-2">Publish Vocabulary</h1>
            <p className="text-slate-300 text-sm mb-8">
              Add new vocabulary words for others to learn
            </p>

            <AdminForm />
          </div>
        </div>
      </main>
    </>
  )
}
