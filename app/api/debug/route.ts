import { createClient } from '@supabase/supabase-js'
import { NextResponse } from 'next/server'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export async function GET() {
  try {
    const envCheck = {
      hasUrl: !!supabaseUrl,
      hasKey: !!supabaseAnonKey,
      urlValue: supabaseUrl ? '***' : 'MISSING',
    }

    if (!supabaseUrl || !supabaseAnonKey) {
      return NextResponse.json({ error: 'Missing env vars', check: envCheck }, { status: 500 })
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey)

    // Try to fetch all vocabularies
    const { data, error, count } = await supabase
      .from('vocabularies')
      .select('*', { count: 'exact' })

    return NextResponse.json({
      success: true,
      envCheck,
      total: count,
      published: data?.filter(v => v.is_published).length || 0,
      samples: data?.slice(0, 3) || [],
      error: error ? error.message : null,
    })
  } catch (error) {
    return NextResponse.json({
      error: 'Debug failed',
      details: String(error),
    }, { status: 500 })
  }
}
