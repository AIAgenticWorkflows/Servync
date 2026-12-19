import { useState, useCallback } from 'react';

export const useSwipe = () => {
  const [swipedJobs, setSwipedJobs] = useState<(number | string)[]>([]);
  const [swipedWorkers, setSwipedWorkers] = useState<string[]>([]);

  const handleJobSwipe = useCallback((direction: 'left' | 'right', jobId: number | string) => {
    setSwipedJobs(prev => [...prev, jobId]);
    // Here you could also add logic based on direction, e.g., API calls
  }, []);

  const handleWorkerSwipe = useCallback((direction: 'left' | 'right', workerId: string) => {
    setSwipedWorkers(prev => [...prev, workerId]);
    // Here you could also add logic based on direction
  }, []);

  return {
    swipedJobs,
    swipedWorkers,
    handleJobSwipe,
    handleWorkerSwipe,
  };
};
