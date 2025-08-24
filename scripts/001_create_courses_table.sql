-- Create courses table
CREATE TABLE IF NOT EXISTS public.courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  short_description TEXT,
  price DECIMAL(10,2) NOT NULL DEFAULT 0,
  duration_hours INTEGER NOT NULL DEFAULT 0,
  level TEXT NOT NULL CHECK (level IN ('Beginner', 'Intermediate', 'Advanced')),
  category TEXT NOT NULL,
  instructor_name TEXT NOT NULL,
  instructor_bio TEXT,
  youtube_video_id TEXT,
  image_url TEXT,
  features TEXT[], -- Array of course features
  learning_outcomes TEXT[], -- Array of learning outcomes
  requirements TEXT[], -- Array of prerequisites
  is_featured BOOLEAN DEFAULT FALSE,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_courses_category ON public.courses(category);
CREATE INDEX IF NOT EXISTS idx_courses_level ON public.courses(level);
CREATE INDEX IF NOT EXISTS idx_courses_featured ON public.courses(is_featured);
CREATE INDEX IF NOT EXISTS idx_courses_published ON public.courses(is_published);

-- Enable RLS (Row Level Security)
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access (no authentication required for viewing courses)
CREATE POLICY "courses_select_all" ON public.courses
  FOR SELECT USING (is_published = true);

-- Admin policies will be handled through service role key in admin functions
