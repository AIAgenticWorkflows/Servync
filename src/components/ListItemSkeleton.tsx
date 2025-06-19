import { Skeleton } from "@/components/ui/skeleton";
import { Card }
from "@/components/ui/card"; // To use the same Card shell

const ListItemSkeleton = () => {
  return (
    <Card className="p-4 space-y-3">
      {/* Header section with Avatar and Title lines */}
      <div className="flex items-start gap-3">
        <Skeleton className="h-12 w-12 rounded-full" /> {/* For Avatar/Image */}
        <div className="space-y-2 flex-1">
          <Skeleton className="h-4 w-3/4" /> {/* Title line */}
          <Skeleton className="h-4 w-1/2" /> {/* Subtitle/Info line */}
          <Skeleton className="h-4 w-5/6" /> {/* Another info line */}
        </div>
        <Skeleton className="h-6 w-1/4" /> {/* For price/rate or other right-aligned info */}
      </div>

      {/* Badges section */}
      <div className="flex flex-wrap gap-2">
        <Skeleton className="h-5 w-16 rounded-md" />
        <Skeleton className="h-5 w-20 rounded-md" />
        <Skeleton className="h-5 w-12 rounded-md" />
      </div>

      {/* Description line */}
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />


      {/* Action Buttons section */}
      <div className="flex gap-3 pt-2">
        <Skeleton className="h-9 w-1/3 rounded-md" />
        <Skeleton className="h-9 w-1/3 rounded-md" />
        <Skeleton className="h-9 w-1/3 rounded-md" />
      </div>
    </Card>
  );
};

export default ListItemSkeleton;
