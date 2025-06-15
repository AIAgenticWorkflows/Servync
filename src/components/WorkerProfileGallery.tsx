
import { Card } from "@/components/ui/card";

export interface WorkerProfileGalleryProps {
  worker: any;
}

const WorkerProfileGallery = ({ worker }: WorkerProfileGalleryProps) => (
  <div className="grid md:grid-cols-3 gap-4">
    {worker.gallery?.map((image: string, idx: number) => (
      <Card key={idx} className="overflow-hidden">
        <img
          src={image}
          alt={`Work sample ${idx + 1}`}
          className="w-full h-48 object-cover hover:scale-105 transition-transform cursor-pointer"
        />
      </Card>
    ))}
  </div>
);

export default WorkerProfileGallery;
