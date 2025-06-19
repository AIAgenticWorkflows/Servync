import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";

const WorkerSearchSkeleton = () => {
  return (
    <Card className="p-4 space-y-4">
      {/* Text input section */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/2" /> {/* Label */}
        <Skeleton className="h-10 w-full" /> {/* Input */}
      </div>

      {/* Skills section (Collapsible trigger and some badge placeholders) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Skeleton className="h-4 w-1/3" /> {/* Label for skills */}
          <Skeleton className="h-8 w-9" /> {/* Collapsible trigger icon */}
        </div>
        {/* Placeholder for a few badges if it were expanded by default, or just omit for simplicity */}
        {/* <div className="flex flex-wrap gap-2">
          <Skeleton className="h-5 w-16 rounded-md" />
          <Skeleton className="h-5 w-20 rounded-md" />
        </div> */}
      </div>

      {/* Location section */}
      <div className="space-y-2">
        <Skeleton className="h-4 w-1/4" /> {/* Label */}
        <Skeleton className="h-10 w-full" /> {/* Location Input */}
      </div>

      {/* Clear filters button placeholder (optional, less critical for skeleton) */}
      {/* <div className="flex flex-col items-end mt-2">
        <Skeleton className="h-9 w-24" />
      </div> */}
    </Card>
  );
};

export default WorkerSearchSkeleton;
