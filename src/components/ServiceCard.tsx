
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Heart, MapPin, DollarSign, Clock } from 'lucide-react'; // Added MapPin, DollarSign, Clock
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from "@/utils/translate";
import { Badge } from '@/components/ui/badge'; // Added Badge for consistency

interface ServiceCardProps {
  job: {
    id: number | string;
    title: string;
    location: string;
    price: string;
    duration: string;
    category: string;
    description: string;
    images: string[];
    urgency: string;
    dateTime: string;
    // Optionally, you may have a `skills` or `tags` field if needed
    tags?: string[];
    skills?: string[];
  };
  onSwipe?: (direction: 'left' | 'right', jobId: number | string) => void;
}

const ServiceCard = ({
  job,
  onSwipe,
}: ServiceCardProps) => { // Apply the interface to props
  const t = useTranslate();

  const [isAnimating, setIsAnimating] = useState(false);

  const { toast } = useToast();

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);

    setTimeout(() => {
      if (direction === 'right') {
        toast({
          title: t("Job Accepted! 🎉"),
          description: `${t("You've accepted the job:")} ${t(job.title)}`,
        });
      }
      onSwipe?.(direction, job.id);
      setIsAnimating(false);
    }, 300);
  };

  return (
    <Card
      className={`overflow-hidden transition-all duration-300 hover:shadow-lg cursor-grab select-none ${isAnimating ? 'transform scale-95 opacity-50' : ''}`}
    >
      <div className="p-4">
        {/* Section 1: Header/Primary Info */}
        <div className="flex items-start gap-3 mb-3">
          {job.images && job.images.length > 0 && (
            <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0">
              <img src={job.images[0]} alt={t(job.title)} className="w-full h-full object-cover" />
            </div>
          )}
          <div className={`flex-1 ${job.images && job.images.length > 0 ? '' : 'ml-0'}`}> {/* Adjust margin if no image */}
            <h3 className="text-lg font-semibold text-gray-900 mb-0.5">{t(job.title)}</h3>
            <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600 mb-1">
              <Badge variant="secondary" className="text-xs">{t(job.category)}</Badge>
              {job.urgency && (
                <Badge variant="destructive" className="text-xs">{t(job.urgency)}</Badge>
              )}
            </div>
            <div className="flex flex-col gap-1 text-sm text-gray-600"> {/* Standardized text style */}
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 flex-shrink-0" /> {/* Standardized icon size */}
                <span>{t(job.location)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {job.price && (
                  <>
                    <DollarSign className="w-4 h-4 flex-shrink-0" /> {/* Standardized icon size */}
                    <span>{job.price}</span>
                  </>
                )}
                {job.price && job.duration && <span className="text-gray-400 mx-1">•</span>} {/* Adjusted separator color */}
                {job.duration && (
                  <>
                    <Clock className="w-4 h-4 flex-shrink-0" /> {/* Standardized icon size */}
                    <span>{job.duration}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Tags/Badges (e.g., job.tags or job.skills) */}
        {/* Category and Urgency badges are kept in header for ServiceCard as per original structure but could be moved here */}
        {(job.tags && job.tags.length > 0) || (job.skills && job.skills.length > 0) ? (
          <div className="flex flex-wrap gap-2 mb-3">
            {job.tags?.map((tag: string, idx: number) => (
              <Badge key={`tag-${idx}`} variant="outline" className="text-xs bg-green-100 text-green-800 border-green-200">{t(tag)}</Badge> /* Added border suggestion */
            ))}
            {job.skills?.map((skill: string, idx: number) => (
              <Badge key={`skill-${idx}`} variant="outline" className="text-xs bg-yellow-100 text-yellow-800 border-yellow-200">{t(skill)}</Badge> /* Added border suggestion */
            ))}
          </div>
        ) : null}

        {/* Section 3: Descriptive Text */}
        {job.description && (
          <p className="text-sm text-gray-600 mb-3 break-words ws-pre-wrap"> {/* Standardized text color */}
            {t(job.description)}
          </p>
        )}

        {/* Section 4: Expandable Content - Omitted as per requirements */}

        {/* Section 5: Action Buttons */}
        <div className="flex gap-3"> {/* Removed pt-1 for now, can be added to both if needed */}
          <Button
            variant="outline"
            className="flex-1 flex items-center justify-center gap-2 border-red-200 text-red-600 hover:bg-red-50" // Matched WorkerCard hover
            onClick={() => handleSwipe('left')}
          >
            <X className="w-4 h-4" />
            {t('Pass')}
          </Button>
          <Button
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600"
            onClick={() => handleSwipe('right')}
          >
            <Heart className="w-4 h-4" />
            {t('Accept Job')}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default ServiceCard;

