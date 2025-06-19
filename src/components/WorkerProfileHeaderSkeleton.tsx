import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card"; // Card might not be needed if this is just the content of a Card

const WorkerProfileHeaderSkeleton = () => {
  return (
    // This component provides the content for a Card, so Card wrapper is in WorkerProfile.tsx
    <div className="flex flex-col md:flex-row gap-6">
      {/* Avatar and initial badge */}
      <div className="flex flex-col items-center md:items-start">
        <Skeleton className="w-32 h-32 rounded-full mb-4" />
        <Skeleton className="h-6 w-32" /> {/* Badge for completed jobs */}
      </div>
      {/* Main info block */}
      <div className="flex-1 space-y-3">
        <Skeleton className="h-8 w-1/2 mb-2" /> {/* Name */}
        {/* Rating and location line */}
        <div className="flex items-center gap-4 mb-3">
          <Skeleton className="h-5 w-28" /> {/* Rating */}
          <Skeleton className="h-5 w-24" /> {/* Location */}
        </div>
        {/* Hourly rate and response time (right aligned part usually) */}
        {/* This part is harder to mimic perfectly without complex flex, keeping it simple */}
        <Skeleton className="h-8 w-1/4 mb-2 md:ml-auto" /> {/* Hourly Rate - simplified alignment */}
        <Skeleton className="h-4 w-1/3 md:ml-auto" />   {/* Response Time - simplified alignment */}

        {/* Skills badges */}
        <div className="flex flex-wrap gap-2 mt-3">
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-24 rounded-md" />
          <Skeleton className="h-6 w-16 rounded-md" />
        </div>
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-3 mt-3">
          <Skeleton className="h-10 flex-1" /> {/* Button */}
          <Skeleton className="h-10 flex-1" /> {/* Button */}
          <Skeleton className="h-10 flex-1" /> {/* Button */}
        </div>
      </div>
    </div>
  );
};

export default WorkerProfileHeaderSkeleton;
