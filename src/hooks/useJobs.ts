import { useState, useEffect } from 'react';
import { supabase } from '../integrations/supabase/client'; // Corrected import path
import type { Job } from '../types/job'; // Assuming Job type is defined in src/types/job.ts

// Define extraMockJobs array here if it's only used within this hook
const extraMockJobs: Job[] = [
  {
    id: 'mock-1',
    company: 'Tech Solutions Inc.',
    title: 'Frontend Developer',
    date_posted: new Date().toISOString(),
    salary_min: 60000,
    salary_max: 90000,
    job_type: 'Full-time',
    location: 'Remote',
    description: 'Join our innovative team to build cutting-edge web applications.',
    user_id: 'mock-user-1',
    company_logo_url: 'https://via.placeholder.com/150',
    apply_url: 'https://example.com/apply/frontend-developer',
  },
  {
    id: 'mock-2',
    company: 'Data Systems LLC',
    title: 'Backend Engineer',
    date_posted: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString(),
    salary_min: 75000,
    salary_max: 110000,
    job_type: 'Full-time',
    location: 'New York, NY',
    description: 'We are looking for a skilled backend engineer to develop and maintain our server-side applications.',
    user_id: 'mock-user-2',
    company_logo_url: 'https://via.placeholder.com/150',
    apply_url: 'https://example.com/apply/backend-engineer',
  },
];

export const useJobs = () => {
  const [realJobs, setRealJobs] = useState<Job[]>([]);
  const [isLoadingJobs, setIsLoadingJobs] = useState(true); // Restore initial state
  const [error, setError] = useState<Error | null>(null); // Typed error state

  const fetchJobs = async () => {
    setIsLoadingJobs(true);
    setError(null); // Reset error state
    try {
      const { data, error: supabaseError } = await supabase
        .from('jobs')
        .select('*') // Restore full select
        .order('created_at', { ascending: false }); // Corrected column name
      if (supabaseError) throw supabaseError;

      setRealJobs(data as Job[] || []);
    } catch (err) {
      console.error('Error fetching jobs:', err); // Keep standard error log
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
    fetchJobs(); // Restore automatic fetch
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
