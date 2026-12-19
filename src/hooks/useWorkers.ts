import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { toWorker, type Worker } from '@/types/worker';

/** Published workers, verified first, then best rated. */
export const useWorkers = () =>
  useQuery<Worker[]>({
    queryKey: ['public_workers'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('public_workers')
        .select('*')
        .order('is_verified', { ascending: false })
        .order('avg_rating', { ascending: false })
        .order('completed_jobs', { ascending: false });
      if (error) throw error;
      return (data ?? []).map(toWorker);
    },
  });
