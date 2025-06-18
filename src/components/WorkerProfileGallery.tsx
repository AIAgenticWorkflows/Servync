
import { useState } from 'react'; // Import useState
import { Card } from "@/components/ui/card";
import { X } from 'lucide-react'; // Import X icon for close button

export interface WorkerProfileGalleryProps {
  worker: any;
}

const WorkerProfileGallery = ({ worker }: WorkerProfileGalleryProps) => {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const openLightbox = (imageUrl: string) => {
    setSelectedImage(imageUrl);
    setLightboxOpen(true);
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedImage(null);
  };

  return (
    <>
      <div className="grid md:grid-cols-3 gap-4">
        {worker.gallery?.map((image: string, idx: number) => (
          <Card
            key={idx}
            className="overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2" // Added focus styling
            onClick={() => openLightbox(image)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                openLightbox(image);
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View image ${idx + 1} larger`}
          >
            <img
              src={image}
              alt={`Work sample ${idx + 1}`}
              className="w-full h-48 object-cover hover:scale-105 transition-transform"
            />
          </Card>
        ))}
        {(!worker.gallery || worker.gallery.length === 0) && (
          <p className="text-gray-600 col-span-full text-center py-4">No gallery images available.</p>
        )}
      </div>

      {lightboxOpen && selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
          onClick={closeLightbox} // Close on backdrop click
        >
          <div
            className="relative max-w-3xl max-h-[90vh]"
            onClick={(e) => e.stopPropagation()} // Prevent backdrop click when clicking on image/modal content
          >
            <img
              src={selectedImage}
              alt="Enlarged work sample"
              className="max-w-full max-h-full object-contain rounded-md"
            />
            <button
              onClick={closeLightbox}
              className="absolute top-2 right-2 text-white bg-black bg-opacity-50 rounded-full p-2 hover:bg-opacity-75 transition-colors"
              aria-label="Close lightbox"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default WorkerProfileGallery;
