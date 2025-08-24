-- Fix RLS policy for contact submissions to allow public inserts
-- Adding policy to allow anyone to insert contact form submissions

-- Allow anyone to insert contact submissions (for the contact form)
CREATE POLICY "Allow public contact form submissions" ON public.contact_submissions
  FOR INSERT 
  TO public 
  WITH CHECK (true);

-- Keep viewing restricted - no SELECT policy means only admins with service role can view
