import React from 'react';
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export const SkeletonProfileHeader = () => {
  return (
    <Card className="p-6 animate-pulse">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar and completed jobs skeleton */}
        <div className="flex flex-col items-center md:items-start">
          <Skeleton className="w-32 h-32 rounded-full mb-4" />
          <Skeleton className="h-6 w-3/4 rounded-md" /> {/* For "jobs completed" badge */}
        </div>

        {/* Main info skeleton */}
        <div className="flex-1 space-y-3">
          {/* Name and rating/location block */}
          <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
            <div className="space-y-2">
              <Skeleton className="h-8 w-3/5 rounded-md" /> {/* Name */}
              <Skeleton className="h-5 w-4/5 rounded-md" /> {/* Rating/reviews + Location */}
            </div>
            <div className="space-y-2 text-right mt-2 md:mt-0">
              <Skeleton className="h-8 w-24 rounded-md ml-auto md:ml-0" /> {/* Hourly Rate */}
              <Skeleton className="h-5 w-32 rounded-md ml-auto md:ml-0" /> {/* Response Time */}
            </div>
          </div>

          {/* Skills skeleton */}
          <div className="flex flex-wrap gap-2 mb-4">
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-6 w-16 rounded-full" />
          </div>

          {/* Description placeholder (was removed from header, but skeleton can represent general text block loading) */}
          {/* <Skeleton className="h-4 w-full rounded-md" />
          <Skeleton className="h-4 w-5/6 rounded-md mb-6" /> */}

          {/* Action buttons skeleton */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Skeleton className="h-10 w-full sm:w-32 rounded-md" />
            <Skeleton className="h-10 w-full sm:w-24 rounded-md" />
            <Skeleton className="h-10 w-full sm:w-28 rounded-md" />
          </div>
        </div>
      </div>
    </Card>
  );
};

export default SkeletonProfileHeader;
