import { useState, useEffect } from 'react';
import { supabase } from '../integrations/supabase/client'; // Corrected import path
import type { Job } from '../types/job'; // Assuming Job type is defined in src/types/job.ts

// extraMockJobs has been removed as it's not compatible with the Job type and not currently used.
// If needed in the future, it should be updated to match the Job type structure.

export const useJobs = () => {
  const [realJobs, setRealJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true); // Ensure loading is true initially
  const [error, setError] = useState<Error | null>(null); // Typed error state

  const fetchJobs = async () => {
    setIsLoadingJobs(true);
    setError(null); // Reset error state
    try {
      const { data, error: supabaseError } = await supabase
        .from('jobs')
        .select('*') // Ensure all fields are selected
        .order('created_at', { ascending: false }); // Corrected column: date_posted -> created_at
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
    fetchJobs(); // Ensure automatic fetching is enabled
  }, []);

  return { realJobs, isLoadingJobs, error, fetchJobs };
};
