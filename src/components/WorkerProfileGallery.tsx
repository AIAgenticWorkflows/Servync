
import { useState } from 'react';
import { Card } from "@/components/ui/card";
import { Dialog, DialogContent, DialogTrigger, DialogClose } from "@/components/ui/dialog";
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { WorkerProfileData } from './WorkerProfile'; // Import the type

export interface WorkerProfileGalleryProps {
  worker: WorkerProfileData; // Use the specific type
}

const WorkerProfileGallery = ({ worker }: WorkerProfileGalleryProps) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Dialog's open state will be controlled by whether selectedImage is null or not

  const openModal = (image: string, index: number) => {
    setSelectedImage(image);
    setCurrentIndex(index);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const showNextImage = () => {
    if (!worker.gallery || worker.gallery.length === 0) return;
    const nextIndex = (currentIndex + 1) % worker.gallery.length;
    setSelectedImage(worker.gallery[nextIndex]);
    setCurrentIndex(nextIndex);
  };

  const showPrevImage = () => {
    if (!worker.gallery || worker.gallery.length === 0) return;
    const prevIndex = (currentIndex - 1 + worker.gallery.length) % worker.gallery.length;
    setSelectedImage(worker.gallery[prevIndex]);
    setCurrentIndex(prevIndex);
  };

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {worker.gallery?.map((image: string, idx: number) => (
          // The Card itself will act as the button trigger
          <DialogTrigger key={idx} asChild>
            <Card
              className="overflow-hidden cursor-pointer group relative focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
              onClick={() => openModal(image, idx)}
              onKeyDown={(e) => { // Added onKeyDown for keyboard activation
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  openModal(image, idx);
                }
              }}
              tabIndex={0} // Make it focusable
              role="button" // ARIA role
              aria-label={`View image ${idx + 1}`} // Descriptive label
            >
              <img
                src={image}
                alt={`Work sample ${idx + 1}`} // Alt text already here, good.
                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </Card>
          </DialogTrigger>
        ))}
        {(!worker.gallery || worker.gallery.length === 0) && (
          <p className="text-gray-600 col-span-full text-center py-4">No gallery images available.</p>
        )}
      </div>

      <Dialog open={!!selectedImage} onOpenChange={(isOpen) => { if (!isOpen) closeModal(); }}>
        <DialogContent className="max-w-3xl p-2 sm:p-4 md:p-6">
          {selectedImage && (
            <div className="relative">
              <img
                src={selectedImage}
                alt="Enlarged work sample" // Alt text for modal image
                className="w-full max-h-[80vh] object-contain rounded-md"
              />
              {worker.gallery && worker.gallery.length > 1 && (
                <>
                  <button
                    onClick={showPrevImage}
                    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black/75"
                    aria-label="Previous image"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={showNextImage}
                    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 text-white p-2 rounded-full hover:bg-black/75 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-black/75"
                    aria-label="Next image"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
              {/* The default DialogClose from shadcn/ui will be used */}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default WorkerProfileGallery;
