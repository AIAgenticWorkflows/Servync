import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from "@/utils/translate";

interface ServiceCardProps {
  job: {
    id: number;
    title: string;
    location: string;
    price: string;
    duration: string;
    category: string;
    description: string;
    images: string[];
    urgency: string;
    dateTime: string;
  };
  onSwipe?: (direction: 'left' | 'right', jobId: number) => void;
}

const ServiceCard = ({
  job,
  onSwipe,
}: any) => {
  const t = useTranslate();

  const [isAnimating, setIsAnimating] = useState(false);

  const { toast } = useToast();

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);
    
    setTimeout(() => {
      if (direction === 'right') {
        toast({
          title: "Job Accepted! 🎉",
          description: `You've accepted the job: ${job.title}`,
        });
      }
      onSwipe?.(direction, job.id);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 hover:shadow-lg cursor-grab select-none ${
        isAnimating ? 'transform scale-95 opacity-50' : ''
      }`}
    >
      {/* Swipe indicators */}
      
      <div className="p-4">
        <div className="flex items-center gap-3 mb-2">
          {/* image or avatar */}
          <div className="flex-1">
            {/* TRANSLATE the job title */}
            <h3 className="text-lg font-semibold text-gray-900">{t(job.title)}</h3>
            {/* Render translated badge/tag */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="inline-block rounded px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800">
                {t(job.category)}
              </span>
              {job.urgency && (
                <span className="inline-block rounded px-2 py-1 text-xs font-medium bg-red-100 text-red-800">
                  {t(job.urgency)}
                </span>
              )}
              {/* Add more tags/badges if needed */}
            </div>
          </div>
        </div>
        {/* TRANSLATE description */}
        <div className="text-sm text-gray-700 mb-2">
          {t(job.description)}
        </div>
        <div className="flex gap-2 text-xs text-gray-500 mb-2">
          <span>{t(job.location)}</span>
          {job.price && (
            <>
              <span>•</span>
              <span>{job.price}</span>
            </>
          )}
          {job.duration && (
            <>
              <span>•</span>
              <span>{job.duration}</span>
            </>
          )}
        </div>
        {/* Swipe Action Buttons */}
        <div className="flex gap-3">
          <Button 
            variant="outline"
            className="flex-1 flex items-center justify-center gap-2 border-red-200 text-red-600 hover:bg-red-50"
            onClick={() => handleSwipe('left')}
          >
            <X className="w-4 h-4" />
            Pass
          </Button>
          <Button 
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600"
            onClick={() => handleSwipe('right')}
          >
            <Heart className="w-4 h-4" />
            Accept Job
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ServiceCard;
