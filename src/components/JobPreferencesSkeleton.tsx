import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

const JobPreferencesSkeleton = () => {
  return (
    <Card className="p-4 mb-4 space-y-3">
      {/* Header toggle part */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Skeleton className="h-5 w-5" /> {/* Icon */}
          <Skeleton className="h-4 w-32" /> {/* Title "Job Preferences" */}
        </div>
        <Skeleton className="h-4 w-4" /> {/* +/- icon */}
      </div>

      {/* Assuming it's expanded for skeleton view, or just show header */}
      {/* If you want to show the content skeleton as if expanded: */}
      <div className="space-y-4 pt-2">
        {/* Job types section */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/4" /> {/* Label "Job Types" */}
          <Skeleton className="h-10 w-full" /> {/* Input field */}
          <div className="flex flex-wrap gap-2">
            <Skeleton className="h-5 w-16 rounded-md" />
            <Skeleton className="h-5 w-20 rounded-md" />
            <Skeleton className="h-5 w-24 rounded-md" />
          </div>
        </div>

        {/* Location section */}
        <div className="space-y-2">
          <Skeleton className="h-4 w-1/4" /> {/* Label "Location" */}
          <Skeleton className="h-10 w-full" /> {/* Location input */}
        </div>
      </div>
    </Card>
  );
};

export default JobPreferencesSkeleton;
