-- Enable RLS for the jobs table if not already enabled
ALTER TABLE public.jobs ENABLE ROW LEVEL SECURITY;

-- Allow public read access to all jobs
DROP POLICY IF EXISTS "Allow public read access to jobs" ON public.jobs;
CREATE POLICY "Allow public read access to jobs"
ON public.jobs
FOR SELECT
TO public -- Or 'anon', 'authenticated' depending on requirements
USING (true);

-- For insert, update, delete, specific policies based on user roles would be needed.
-- Example: Allow authenticated users to insert jobs (assuming a user_id column exists and matches auth.uid())
-- DROP POLICY IF EXISTS "Allow insert for authenticated users" ON public.jobs;
-- CREATE POLICY "Allow insert for authenticated users"
-- ON public.jobs
-- FOR INSERT
-- TO authenticated
-- WITH CHECK (auth.uid() = user_id);
