import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card"; // Card might not be needed if this is just the content of a Card

const WorkerProfileAboutSkeleton = () => {
  return (
    // This component provides the content for the "About" tab,
    // which might itself be within a Card or just a div.
    // The structure here mimics WorkerProfileAbout.tsx's own Card usage.
    <div>
      {/* About section card */}
      <Card className="mb-6">
        <div className="p-6 space-y-3">
          <Skeleton className="h-6 w-1/3 mb-2" /> {/* "About {name}" title */}
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-5/6" />
        </div>
      </Card>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Services card */}
        <Card>
          <div className="p-6 space-y-3">
            <Skeleton className="h-5 w-1/2 mb-2" /> {/* "Services Offered" title */}
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        </Card>

        {/* Pro info card */}
        <Card>
          <div className="p-6 space-y-3">
            <Skeleton className="h-5 w-1/2 mb-2" /> {/* "Professional Info" title */}
            <Skeleton className="h-4 w-3/4" /> {/* Joined Date */}
            <Skeleton className="h-4 w-full" /> {/* Working Hours */}
            <div className="mt-4 space-y-2">
              <Skeleton className="h-5 w-1/3 mb-1" /> {/* "Certifications" title */}
              <div className="flex flex-wrap gap-2">
                <Skeleton className="h-5 w-20 rounded-md" />
                <Skeleton className="h-5 w-24 rounded-md" />
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default WorkerProfileAboutSkeleton;
