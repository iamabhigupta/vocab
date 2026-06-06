import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables')
}

const supabase = createClient(supabaseUrl, supabaseAnonKey)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const published = searchParams.get('published') === 'true'

  try {
    let query = supabase.from('vocabularies').select('*')

    if (published) {
      query = query.eq('is_published', true)
    }

    const { data, error } = await query.order('created_at', { ascending: false })

    if (error) {
      console.error('[v0] Database error:', error)
      return NextResponse.json({ error: error.message }, { status: 400 })
    }

    return NextResponse.json(data || [])
  } catch (error) {
    console.error('[v0] API error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch vocabularies' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { word, meaning, synonyms, antonyms, example_sentence, is_published } = body

    if (!word || !meaning) {
      return NextResponse.json(
        { message: 'Word and meaning are required' },
        { status: 400 }
      )
    }

    const { data, error } = await supabase
      .from('vocabularies')
      .insert({
        word,
        meaning,
        synonyms: synonyms || [],
        antonyms: antonyms || [],
        example_sentence: example_sentence || null,
        is_published: is_published !== false,
      })
      .select()

    if (error) {
      console.error('[v0] Insert error:', error)
      return NextResponse.json({ message: error.message }, { status: 400 })
    }

    return NextResponse.json(data?.[0], { status: 201 })
  } catch (error) {
    console.error('[v0] POST error:', error)
    return NextResponse.json(
      { message: 'Failed to create vocabulary' },
      { status: 500 }
    )
  }
}
