-- Create participants table for merit leaderboard
CREATE TABLE IF NOT EXISTS public.participants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for efficient sorting by points
CREATE INDEX IF NOT EXISTS idx_participants_points ON public.participants(points DESC);

-- Create index for name searches
CREATE INDEX IF NOT EXISTS idx_participants_name ON public.participants(name);

-- Enable Row Level Security (RLS)
ALTER TABLE public.participants ENABLE ROW LEVEL SECURITY;

-- Create policies for admin access (we'll handle admin auth later)
-- For now, allow read access to everyone for the public leaderboard
CREATE POLICY "Allow public read access to participants" 
  ON public.participants FOR SELECT 
  USING (true);

-- Admin policies will be added when we implement authentication
-- CREATE POLICY "Allow admin insert" ON public.participants FOR INSERT WITH CHECK (auth.jwt() ->> 'role' = 'admin');
-- CREATE POLICY "Allow admin update" ON public.participants FOR UPDATE USING (auth.jwt() ->> 'role' = 'admin');
-- CREATE POLICY "Allow admin delete" ON public.participants FOR DELETE USING (auth.jwt() ->> 'role' = 'admin');
