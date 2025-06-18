import React from 'react';
import JobPreferences from '@/components/JobPreferences';
import ServiceCard from '@/components/ServiceCard';
import { Card } from '@/components/ui/card';
// Assuming Job type is defined elsewhere and can be imported if needed for props
// import type { Job } from '@/types/job';
import type { TFunction } from 'i18next'; // Or your specific t function type

interface BrowseJobsViewProps {
  selectedCategories: string[];
  onCategoriesChange: (categories: string[]) => void;
  jobPrefLocation: string;
  onJobPrefLocationChange: (location: string) => void;
  filteredJobs: any[]; // Adjust type if Job type is available
  onJobSwipe: (direction: 'left' | 'right', jobId: number) => void;
  t: TFunction;
}

const BrowseJobsView: React.FC<BrowseJobsViewProps> = ({
  selectedCategories,
  onCategoriesChange,
  jobPrefLocation,
  onJobPrefLocationChange,
  filteredJobs,
  onJobSwipe,
  t,
}) => {
  return (
    <div className="space-y-4">
      <JobPreferences
        selectedCategories={selectedCategories}
        onCategoriesChange={onCategoriesChange}
        location={jobPrefLocation}
        onLocationChange={onJobPrefLocationChange}
      />

      <div className="text-center py-2">
        <p className="text-gray-600">
          {t('Swipe right to accept a job')}
        </p>
      </div>

      <div className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <ServiceCard
              key={job.id}
              job={{ // Ensure this matches the expected structure for ServiceCard's job prop
                id: job.id,
                title: job.title,
                location: job.location || '',
                price: job.price || '',
                duration: job.duration || '',
                category: job.category,
                description: job.description || '',
                images: job.media_urls || [], // Assuming media_urls is the correct field
                urgency: job.urgency,
                dateTime: job.date_time || ''
              }}
              onSwipe={onJobSwipe}
            />
          ))
        ) : (
          <Card className="p-8 text-center">
            <p className="text-gray-600">{t('No jobs match your preferences')}</p>
            <p className="text-sm text-gray-500 mt-2">
              {t('Try adjusting your job preferences above')}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
};

export default BrowseJobsView;
