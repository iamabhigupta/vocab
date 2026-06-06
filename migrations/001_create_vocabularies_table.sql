-- Create vocabularies table for flashcard app
CREATE TABLE IF NOT EXISTS public.vocabularies (
  id BIGSERIAL PRIMARY KEY,
  word VARCHAR(255) NOT NULL,
  meaning TEXT NOT NULL,
  synonyms TEXT[] DEFAULT '{}',
  antonyms TEXT[] DEFAULT '{}',
  example_sentence TEXT,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_vocabularies_published ON public.vocabularies(is_published);
CREATE INDEX IF NOT EXISTS idx_vocabularies_created_at ON public.vocabularies(created_at DESC);

-- Enable Row Level Security
ALTER TABLE public.vocabularies ENABLE ROW LEVEL SECURITY;

-- Allow public read access to published vocabularies
CREATE POLICY "Allow public read published" ON public.vocabularies
  FOR SELECT
  USING (is_published = true);

-- Allow anyone to insert vocabularies (for admin publish functionality)
CREATE POLICY "Allow anyone to insert" ON public.vocabularies
  FOR INSERT
  WITH CHECK (true);

-- Allow updates to published status
CREATE POLICY "Allow updates to is_published" ON public.vocabularies
  FOR UPDATE
  USING (true)
  WITH CHECK (true);
