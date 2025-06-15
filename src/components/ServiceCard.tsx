import { useState, useRef } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, DollarSign, AlertCircle, X, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from '@/utils/translate';

interface Job {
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
}

interface ServiceCardProps {
  job: Job;
  onSwipe?: (direction: 'left' | 'right', jobId: number) => void;
}

const ServiceCard = ({ job, onSwipe }: ServiceCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const { toast } = useToast();
  const t = useTranslate();

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);
    
    setTimeout(() => {
      if (direction === 'right') {
        toast({
          title: "Job Accepted! 🎉",
          description: `You've accepted the ${job.title} job in ${job.location}`,
        });
      }
      onSwipe?.(direction, job.id);
      setIsAnimating(false);
    }, 300);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    startX.current = e.touches[0].clientX;
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - startX.current;
    setDragOffset(diff);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    if (Math.abs(dragOffset) > 100) {
      const direction = dragOffset > 0 ? 'right' : 'left';
      handleSwipe(direction);
    }
    
    setDragOffset(0);
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    startX.current = e.clientX;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const diff = e.clientX - startX.current;
    setDragOffset(diff);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    
    if (Math.abs(dragOffset) > 100) {
      const direction = dragOffset > 0 ? 'right' : 'left';
      handleSwipe(direction);
    }
    
    setDragOffset(0);
  };

  const getCategoryColor = (category: string) => {
    const map: Record<string, string> = {
      Plumbing: "bg-blue-100 text-blue-800",
      Electrical: "bg-yellow-100 text-yellow-800",
      Cleaning: "bg-green-100 text-green-800",
      Handyman: "bg-purple-100 text-purple-800",
      Gardening: "bg-green-200 text-green-900",
      Painting: "bg-purple-100 text-purple-800",
      Carpentry: "bg-amber-100 text-amber-800",
      HVAC: "bg-gray-300 text-gray-900",
    };
    return map[category] || "bg-gray-100 text-gray-800";
  };
  const getUrgencyColor = (urgency: string) => {
    const map: Record<string, string> = {
      Urgent: "bg-red-100 text-red-800",
      "This week": "bg-orange-100 text-orange-800",
      "This weekend": "bg-blue-100 text-blue-800"
    };
    return map[urgency] || "bg-gray-100 text-gray-800";
  };

  return (
    <Card 
      className={`overflow-hidden transition-all duration-300 hover:shadow-lg cursor-grab select-none ${
        isAnimating ? 'transform scale-95 opacity-50' : ''
      }`}
      style={{
        transform: `translateX(${dragOffset}px) rotate(${dragOffset * 0.1}deg)`,
        opacity: isDragging ? 0.8 : 1
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* Swipe indicators */}
      {isDragging && (
        <>
          <div 
            className={`absolute inset-0 flex items-center justify-start pl-8 z-10 transition-opacity ${
              dragOffset > 50 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="bg-green-500 text-white rounded-full p-2">
              <Heart className="w-6 h-6" />
            </div>
          </div>
          <div 
            className={`absolute inset-0 flex items-center justify-end pr-8 z-10 transition-opacity ${
              dragOffset < -50 ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="bg-red-500 text-white rounded-full p-2">
              <X className="w-6 h-6" />
            </div>
          </div>
        </>
      )}

      {/* Job Image */}
      <div className="relative h-48">
        <img 
          src={job.images[0]} 
          alt={job.title}
          className="w-full h-full object-cover"
          draggable={false}
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={getCategoryColor(job.category)}>
            {t(job.category)}
          </Badge>
          <Badge className={getUrgencyColor(job.urgency)}>
            <AlertCircle className="w-3 h-3 mr-1" />
            {t(job.urgency)}
          </Badge>
        </div>
        <div className="absolute top-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1">
            <span className="text-lg font-bold text-green-600">{job.price}</span>
          </div>
        </div>
      </div>

      {/* Job Details */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">{job.title}</h3>
        
        <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            {job.location}
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {job.duration}
          </div>
        </div>

        <div className="text-sm text-gray-600 mb-3">
          <strong>{t("When:")}</strong> {job.dateTime}
        </div>

        {isExpanded && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">{t(job.description)}</p>
          </div>
        )}

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          className="text-blue-600 p-0 h-auto mb-4"
        >
          {isExpanded ? t('Show less') : t('Show more details')}
        </Button>

        {/* Action Buttons */}
        <div className="flex gap-3">
          <Button 
            variant="outline"
            className="flex-1 flex items-center justify-center gap-2 border-red-200 text-red-600 hover:bg-red-50"
            onClick={(e) => {
              e.stopPropagation();
              handleSwipe('left');
            }}
          >
            <X className="w-4 h-4" />
            {t('Pass')}
          </Button>
          <Button 
            className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600"
            onClick={(e) => {
              e.stopPropagation();
              handleSwipe('right');
            }}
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
