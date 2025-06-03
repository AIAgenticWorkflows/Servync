
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Clock, DollarSign, AlertCircle, X, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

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
}

const ServiceCard = ({ job }: ServiceCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { toast } = useToast();

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);
    
    setTimeout(() => {
      if (direction === 'right') {
        toast({
          title: "Job Accepted! 🎉",
          description: `You've accepted the ${job.title} job in ${job.location}`,
        });
      }
      setIsAnimating(false);
    }, 300);
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'Plumbing': 'bg-blue-100 text-blue-800',
      'Electrical': 'bg-yellow-100 text-yellow-800',
      'Cleaning': 'bg-green-100 text-green-800',
      'Handyman': 'bg-purple-100 text-purple-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getUrgencyColor = (urgency: string) => {
    const colors = {
      'Urgent': 'bg-red-100 text-red-800',
      'This week': 'bg-orange-100 text-orange-800',
      'This weekend': 'bg-blue-100 text-blue-800'
    };
    return colors[urgency as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${
      isAnimating ? 'transform scale-95 opacity-50' : ''
    }`}>
      {/* Job Image */}
      <div className="relative h-48">
        <img 
          src={job.images[0]} 
          alt={job.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge className={getCategoryColor(job.category)}>
            {job.category}
          </Badge>
          <Badge className={getUrgencyColor(job.urgency)}>
            <AlertCircle className="w-3 h-3 mr-1" />
            {job.urgency}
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
          <strong>When:</strong> {job.dateTime}
        </div>

        {isExpanded && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <p className="text-sm text-gray-700">{job.description}</p>
          </div>
        )}

        <Button 
          variant="ghost" 
          size="sm" 
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-blue-600 p-0 h-auto mb-4"
        >
          {isExpanded ? 'Show less' : 'Show more details'}
        </Button>

        {/* Action Buttons */}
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
            className="flex-1 flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600"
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
