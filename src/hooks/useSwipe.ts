import { useState, useCallback } from 'react';

export const useSwipe = () => {
  const [swipedJobs, setSwipedJobs] = useState<number[]>([]);
  const [swipedWorkers, setSwipedWorkers] = useState<number[]>([]);

  const handleJobSwipe = useCallback((direction: 'left' | 'right', jobId: number) => {
    setSwipedJobs(prev => [...prev, jobId]);
    // Here you could also add logic based on direction, e.g., API calls
    console.log(`Job ${jobId} swiped ${direction}`);
  }, []);

  const handleWorkerSwipe = useCallback((direction: 'left' | 'right', workerId: number) => {
    setSwipedWorkers(prev => [...prev, workerId]);
    // Here you could also add logic based on direction
    console.log(`Worker ${workerId} swiped ${direction}`);
  }, []);

  return {
    swipedJobs,
    swipedWorkers,
    handleJobSwipe,
    handleWorkerSwipe,
  };
};
