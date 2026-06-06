'use client'

import Link from 'next/link'
import { BookOpen } from 'lucide-react'

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/80 backdrop-blur-lg border-b border-slate-700">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 hover:opacity-90 transition-opacity">
          <BookOpen className="w-6 h-6 text-blue-400" />
          <span className="font-bold text-lg text-white hidden sm:inline">VocabCards</span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors duration-200"
          >
            Learn
          </Link>
          <Link
            href="/admin/publish"
            className="text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors duration-200"
          >
            Publish
          </Link>
          <Link
            href="/export"
            className="text-sm font-medium text-slate-100 hover:text-blue-400 transition-colors duration-200"
          >
            Export
          </Link>
        </nav>
      </div>
    </header>
  )
}
