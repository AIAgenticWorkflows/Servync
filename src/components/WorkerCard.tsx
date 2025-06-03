
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, CheckCircle, Clock, X, Heart } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Worker {
  id: number;
  name: string;
  rating: number;
  completedJobs: number;
  skills: string[];
  location: string;
  distance: string;
  hourlyRate: string;
  avatar: string;
  lastJob: string;
  verified: boolean;
  responseTime: string;
}

interface WorkerCardProps {
  worker: Worker;
}

const WorkerCard = ({ worker }: WorkerCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { toast } = useToast();

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);
    
    setTimeout(() => {
      if (direction === 'right') {
        toast({
          title: "Request Sent! 💼",
          description: `You've sent a request to ${worker.name}`,
        });
      }
      setIsAnimating(false);
    }, 300);
  };

  const getSkillColor = (skill: string) => {
    const colors = {
      'Plumbing': 'bg-blue-100 text-blue-800',
      'Electrical': 'bg-yellow-100 text-yellow-800',
      'Basic Electrical': 'bg-yellow-100 text-yellow-800',
      'House Cleaning': 'bg-green-100 text-green-800',
      'Office Cleaning': 'bg-green-100 text-green-800',
      'Solar Installation': 'bg-orange-100 text-orange-800'
    };
    return colors[skill as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className={`overflow-hidden transition-all duration-300 hover:shadow-lg ${
      isAnimating ? 'transform scale-95 opacity-50' : ''
    }`}>
      {/* Worker Header */}
      <div className="p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="relative">
            <img 
              src={worker.avatar} 
              alt={worker.name}
              className="w-16 h-16 rounded-full object-cover"
            />
            {worker.verified && (
              <CheckCircle className="absolute -bottom-1 -right-1 w-5 h-5 text-green-500 bg-white rounded-full" />
            )}
          </div>
          
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="text-lg font-semibold text-gray-900">{worker.name}</h3>
            </div>
            
            <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-medium">{worker.rating}</span>
              </div>
              <span>•</span>
              <span>{worker.completedJobs} jobs</span>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-600">
              <MapPin className="w-4 h-4" />
              <span>{worker.location}</span>
              <span>•</span>
              <span className="font-medium text-green-600">{worker.distance}</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-lg font-bold text-gray-900">{worker.hourlyRate}</div>
          </div>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2 mb-3">
          {worker.skills.map((skill, index) => (
            <Badge key={index} className={getSkillColor(skill)}>
              {skill}
            </Badge>
          ))}
        </div>

        {/* Last Job */}
        <div className="text-sm text-gray-600 mb-2">
          <strong>Last job:</strong> {worker.lastJob}
        </div>

        {isExpanded && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Clock className="w-4 h-4" />
              {worker.responseTime}
            </div>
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
            Skip
          </Button>
          <Button 
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600"
            onClick={() => handleSwipe('right')}
          >
            <Heart className="w-4 h-4" />
            Request
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default WorkerCard;
