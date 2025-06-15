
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
    // Optionally, you may have a `skills` or `tags` field if needed
    tags?: string[];
    skills?: string[];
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
      {/* Swipe indicators */}

      <div className="p-4">
        <div className="flex items-center gap-3 mb-2">
          {/* image or avatar */}
          <div className="flex-1">
            {/* TRANSLATE the job title */}
            <h3 className="text-lg font-semibold text-gray-900">
              {t(job.title)}
            </h3>
            {/* Render translated badge/tag(s), now ensuring any tags, skills, etc. are also translated */}
            <div className="flex flex-wrap gap-2 mb-2">
              <span className="inline-block rounded px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800">
                {t(job.category)}
              </span>
              {job.urgency && (
                <span className="inline-block rounded px-2 py-1 text-xs font-medium bg-red-100 text-red-800">
                  {t(job.urgency)}
                </span>
              )}
              {/* Render skills/tags if present, e.g. for cases like "basic electrical" */}
              {Array.isArray(job.tags) &&
                job.tags.map((tag: string, idx: number) => (
                  <span
                    key={tag + idx}
                    className="inline-block rounded px-2 py-1 text-xs font-medium bg-green-100 text-green-800"
                  >
                    {t(tag)}
                  </span>
                ))}
              {Array.isArray(job.skills) &&
                job.skills.map((skill: string, idx: number) => (
                  <span
                    key={skill + idx}
                    className="inline-block rounded px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800"
                  >
                    {t(skill)}
                  </span>
                ))}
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

