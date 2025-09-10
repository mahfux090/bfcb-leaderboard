-- Update RLS policies to allow authenticated users (admins) to manage participants
-- Drop existing policies first
DROP POLICY IF EXISTS "Allow public read access to participants" ON public.participants;

-- Create new policies for authenticated admin access
CREATE POLICY "Allow public read access to participants" 
  ON public.participants FOR SELECT 
  USING (true);

CREATE POLICY "Allow authenticated users to insert participants" 
  ON public.participants FOR INSERT 
  WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated users to update participants" 
  ON public.participants FOR UPDATE 
  USING (auth.uid() IS NOT NULL);

CREATE POLICY "Allow authenticated users to delete participants" 
  ON public.participants FOR DELETE 
  USING (auth.uid() IS NOT NULL);
