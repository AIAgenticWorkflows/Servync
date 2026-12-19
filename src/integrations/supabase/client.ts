import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

// The Supabase project is set with environment variables so it can change
// without a code change. Locally put them in .env.local; on Vercel set them in
// Project Settings → Environment Variables. Both values are safe to expose in
// the browser (the anon key only allows what row-level security permits).
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

if (!SUPABASE_URL || !SUPABASE_PUBLISHABLE_KEY) {
  // Fail loudly in the console rather than silently calling a wrong project.
  console.error('Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. See README "Database setup".');
}

// Import the supabase client like this:
// import { supabase } from "@/integrations/supabase/client";

export const supabase = createClient<Database>(
  SUPABASE_URL ?? 'http://localhost:54321',
  SUPABASE_PUBLISHABLE_KEY ?? 'missing-anon-key',
);
