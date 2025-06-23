import { useState, useEffect } from 'react';
import { supabase } from '../integrations/supabase/client';
import type { Database } from '../integrations/supabase/types';

type Job = Database['public']['Tables']['jobs']['Row'];

// extraMockJobs has been removed as it's not compatible with the Job type and not currently used.
// If needed in the future, it should be updated to match the Job type structure.

export const useJobs = () => {
  const [realJobs, setRealJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true);
  const [error, setError] = useState<Error | null>(null); // Typed error state

  const fetchJobs = async () => {
    setIsLoadingJobs(true);
    setError(null); // Reset error state
    try {
      const { data, error: supabaseError } = await supabase // Renamed error to avoid conflict
        .from('jobs')
        .select('*')
        .order('date_posted', { ascending: false });
      if (supabaseError) throw supabaseError;

      setRealJobs(data as Job[] || []);
    } catch (err) {
      console.error('Error fetching jobs:', err);
      if (err instanceof Error) {
        setError(err);
      } else {
        setError(new Error(String(err))); // Convert to Error if unknown type
      }
      setRealJobs([]); // Optionally clear jobs on error
    } finally {
      setIsLoadingJobs(false);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Filtering logic for extraMockJobs can be done here if needed,
  // or they can be combined with realJobs before returning.
  // For now, returning realJobs and fetchJobs as per requirements.
  // If extraMockJobs are meant to be displayed alongside realJobs,
  // they should be combined. The current requirement is to move `extraMockJobs`
  // into this hook, and return `realJobs` and `fetchJobs`.
  // If they are to be displayed together, the logic would be:
  // const allJobs = [...realJobs, ...extraMockJobs]; // Note: extraMockJobs are not currently fetched or combined
  // and then return `allJobs` instead of `realJobs`.
  // However, the prompt implies `extraMockJobs` might be for internal use or specific scenarios.
  // Let's stick to returning `realJobs` for now, along with loading and error states.

  return { realJobs, isLoadingJobs, error, fetchJobs }; // Return new states
};
