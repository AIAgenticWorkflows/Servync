import React from 'react';
import WorkerSearch from '@/components/WorkerSearch';
import WorkerSearchSkeleton from '@/components/WorkerSearchSkeleton';
import WorkerCard, { type Worker } from '@/components/WorkerCard'; // Import Worker type
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
// import type { Worker } from '@/types/worker'; // This can be removed if WorkerCard.Worker is used
import type { TFunction } from '@/utils/translate';
import ListItemSkeleton from '@/components/ListItemSkeleton';

interface BrowseWorkersViewProps {
  onWorkerSearchChange: (searchTerm: string, selectedSkills: string[], location: string) => void;
  workerLocation: string;
  paginatedWorkers: Worker[]; // Use Worker[] type
  onWorkerSwipe: (direction: 'left' | 'right', workerId: string) => void;
  totalWorkerPages: number;
  workerPage: number;
  setWorkerPage: (page: number) => void;
  t: TFunction;
  isLoading: boolean;
  hasError?: boolean;
  /** Number of published workers before filtering. 0 means nobody has joined yet. */
  totalWorkers?: number;
  onBecomeWorker?: () => void;
}

const BrowseWorkersView: React.FC<BrowseWorkersViewProps> = ({
  onWorkerSearchChange,
  workerLocation,
  paginatedWorkers,
  onWorkerSwipe,
  totalWorkerPages,
  workerPage,
  setWorkerPage,
  t,
  isLoading,
  hasError = false,
  totalWorkers = 0,
  onBecomeWorker,
}) => {
  return (
    <div className="space-y-4">
      {isLoading ? (
        <WorkerSearchSkeleton />
      ) : (
        <WorkerSearch
          onSearchChange={onWorkerSearchChange}
          location={workerLocation}
        />
      )}

      {!isLoading && (
        <div className="text-center py-2">
          <p className="text-gray-600">
            {t('Swipe right to request a worker')}
          </p>
        </div>
      )}

      <div className="space-y-4">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <ListItemSkeleton key={`worker-skeleton-${index}`} />
          ))
        ) : hasError ? (
          <Card className="p-8 text-center">
            <p className="text-red-600">{t('Could not load workers. Please refresh the page.')}</p>
          </Card>
        ) : totalWorkers === 0 ? (
          <Card className="p-8 text-center space-y-3">
            <p className="text-gray-800 font-medium">{t('We are signing up our first verified workers.')}</p>
            <p className="text-sm text-gray-600">{t('Are you a plumber, electrician, mason, cleaner or other tradesperson in Mauritius? Create your free profile.')}</p>
            {onBecomeWorker && (
              <Button onClick={onBecomeWorker}>{t('Join as a worker')}</Button>
            )}
          </Card>
        ) : paginatedWorkers.length > 0 ? (
          paginatedWorkers.map((worker) => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onSwipe={onWorkerSwipe}
            />
          ))
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-600">{t('No workers match your search')}</p>
            <p className="text-sm text-gray-500 mt-2">
              {t('Try adjusting your search terms or clearing filters')}
            </p>
          </Card>
        )}
        {/* Paging control, only show if >1 page */}
        {totalWorkerPages > 1 && (
          <div className="flex justify-center mt-4">
            <nav className="flex gap-2" aria-label="Pagination">
              <Button
                onClick={() => setWorkerPage(Math.max(workerPage - 1, 1))}
                className={`px-3 py-2 rounded-md ${workerPage === 1 ? "bg-gray-300 text-gray-400 cursor-default" : "bg-white hover:bg-gray-100 text-gray-700"}`}
                disabled={workerPage === 1}
              >
                &lt;
              </Button>
              {[...Array(totalWorkerPages)].map((_, i) => (
                <Button
                  key={i + 1}
                  onClick={() => setWorkerPage(i + 1)}
                  className={`px-3 py-2 rounded-md ${workerPage === i + 1 ? "bg-blue-600 text-white" : "bg-white hover:bg-blue-50 text-blue-600"}`}
                >
                  {i + 1}
                </Button>
              ))}
              <Button
                onClick={() => setWorkerPage(Math.min(workerPage + 1, totalWorkerPages))}
                className={`px-3 py-2 rounded-md ${workerPage === totalWorkerPages ? "bg-gray-300 text-gray-400 cursor-default" : "bg-white hover:bg-gray-100 text-gray-700"}`}
                disabled={workerPage === totalWorkerPages}
              >
                &gt;
              </Button>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default BrowseWorkersView;
