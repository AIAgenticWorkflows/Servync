import React from 'react';
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const SkeletonCard = () => {
  return (
    <Card className="p-4 space-y-4 animate-pulse">
      {/* Section 1: Header/Primary Info */}
      <div className="flex items-start gap-3">
        <Skeleton className="w-16 h-16 rounded-full flex-shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-5 w-3/4 rounded" /> {/* Name */}
          <Skeleton className="h-4 w-1/2 rounded" /> {/* Sub-line 1 (e.g., rating/jobs) */}
          <Skeleton className="h-4 w-2/3 rounded" /> {/* Sub-line 2 (e.g., location/distance) */}
        </div>
        <Skeleton className="h-6 w-1/4 rounded" /> {/* Price/Hourly Rate */}
      </div>

      {/* Section 2: Skills/Badges */}
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-5 w-16 rounded-full" />
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-5 w-14 rounded-full" />
      </div>

      {/* Section 3: Descriptive Text */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-5/6 rounded" />
      </div>

      {/* Section 4: Expandable (Optional, can be simple like a line) */}
      <Skeleton className="h-4 w-1/3 rounded mb-1" />


      {/* Section 5: Action Buttons */}
      <div className="flex gap-3">
        <Skeleton className="h-10 flex-1 rounded-md" />
        <Skeleton className="h-10 flex-1 rounded-md" />
        {/* Add a third button skeleton if WorkerCard has 3, or keep 2 for ServiceCard */}
         <Skeleton className="h-10 flex-1 rounded-md" />
      </div>
    </Card>
  );
};

export default SkeletonCard;
