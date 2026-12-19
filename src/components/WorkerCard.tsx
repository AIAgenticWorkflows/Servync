import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { MapPin, Star, CheckCircle, Clock, X, Heart, Eye } from 'lucide-react';
import { useTranslate } from '@/utils/translate';

import type { Worker } from '@/types/worker';
export type { Worker };

interface WorkerCardProps {
  worker: Worker;
  onSwipe?: (direction: 'left' | 'right', workerId: string) => void;
}

const WorkerCard = ({ worker, onSwipe }: WorkerCardProps) => { // Apply the interface to props
  const navigate = useNavigate();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const startX = useRef(0);
  const t = useTranslate();

  const handleSwipe = (direction: 'left' | 'right') => {
    setIsAnimating(true);
    
    setTimeout(() => {
      onSwipe?.(direction, worker.id);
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
    e.preventDefault();
    startX.current = e.clientX;
    setIsDragging(true);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    const diff = e.clientX - startX.current;
    setDragOffset(diff);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;
    e.preventDefault();
    setIsDragging(false);
    
    if (Math.abs(dragOffset) > 100) {
      const direction = dragOffset > 0 ? 'right' : 'left';
      handleSwipe(direction);
    }
    
    setDragOffset(0);
  };

  const handleViewProfile = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigate(`/worker/${worker.id}`);
  };

  // Map skill to color class, and allow translation
  const getSkillColor = (skill: string) => {
    const key = skill.replace(/[^a-zA-Z ]/g, ""); // crude normalization
    // Added corresponding border colors to each skill
    const colorMap: Record<string, string> = {
      Plumbing: "bg-blue-100 text-blue-800 border-blue-200",
      Electrical: "bg-yellow-100 text-yellow-800 border-yellow-200",
      "Basic Electrical": "bg-yellow-100 text-yellow-800 border-yellow-200",
      Cleaning: "bg-green-100 text-green-800 border-green-200",
      "House Cleaning": "bg-green-100 text-green-800 border-green-200",
      "Office Cleaning": "bg-green-100 text-green-800 border-green-200",
      "Solar Installation": "bg-orange-100 text-orange-800 border-orange-200",
      Gardening: "bg-green-200 text-green-900 border-green-300", // Slightly darker border for darker bg
      Painting: "bg-purple-100 text-purple-800 border-purple-200",
      Carpentry: "bg-amber-100 text-amber-800 border-amber-200",
      "HVAC": "bg-gray-300 text-gray-900 border-gray-400", // Slightly darker border for darker bg
      Handyman: "bg-indigo-100 text-indigo-800 border-indigo-200",
      Moving: "bg-pink-100 text-pink-800 border-pink-200"
    };
    return colorMap[key] || "bg-gray-100 text-gray-800 border-gray-200"; // Default with border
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
            <div className="bg-blue-500 text-white rounded-full p-2">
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

      <div className="p-4">
        {/* Section 1: Header/Primary Info */}
        <div className="flex items-start gap-3 mb-3">
          <div className="relative flex-shrink-0">
            {worker.avatar ? (
              <img
                src={worker.avatar}
                alt={`Avatar of ${worker.name}`}
                className="w-16 h-16 rounded-full object-cover"
                draggable={false}
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xl font-semibold" aria-hidden>
                {worker.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}
              </div>
            )}
            {worker.verified && (
              <CheckCircle className="absolute -bottom-1 -right-1 w-5 h-5 text-green-500 bg-white rounded-full" />
            )}
          </div>
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-900 mb-0.5 flex items-center gap-2 flex-wrap">
              {worker.name}
              {worker.verified && (
                <Badge className="bg-green-100 text-green-800 border-green-200 hover:bg-green-100 text-[11px] px-1.5 py-0">
                  {t('Verified')}
                </Badge>
              )}
            </h3>
            <div className="flex items-center gap-2 text-sm text-gray-600 mb-0.5">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-current" />
                <span className="font-medium">
                  {worker.reviewCount > 0 ? `${worker.rating.toFixed(1)} (${worker.reviewCount})` : t('New')}
                </span>
              </div>
              <span>•</span>
              <span>{worker.completedJobs} {t("jobs completed")}</span>
            </div>
            <div className="flex items-center gap-1.5 text-sm text-gray-600">
              <MapPin className="w-4 h-4 flex-shrink-0" />
              <span>{t(worker.location)}</span>
              {worker.distance && (
                <>
                  <span className="text-gray-400">•</span>
                  <span className="font-medium text-green-600">{worker.distance}</span>
                </>
              )}
            </div>
          </div>

          <div className="text-right flex-shrink-0">
            <div className="text-lg font-bold text-gray-900">{worker.hourlyRate}</div>
          </div>
        </div>

        {/* Section 2: Skills/Badges */}
        {worker.skills && worker.skills.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {worker.skills.map((skill: string, i: number) => (
              <Badge key={i}
                variant="outline"
                className={`text-xs ${getSkillColor(skill)}`}
              >
                {t(skill)}
              </Badge>
            ))}
          </div>
        )}

        {/* Section 3: Descriptive Text (Last Job) */}
        {worker.lastJob && (
          <div className="text-sm text-gray-600 mb-3">
            <span className="font-medium">{t('Last job:')}</span>{' '}
            {
              (() => {
                const [desc, when] = worker.lastJob.split(' - ');
                return (
                  <>
                    <span>{t(desc?.trim() || "")}</span>
                    {when && <span className="text-gray-500"> - {when}</span>}
                  </>
                );
              })()
            }
          </div>
        )}

        {/* Section 4: Expandable Content */}
        <div className="mb-3">
          {isExpanded && (
            <div className="p-3 bg-gray-50 rounded-lg mb-2 space-y-1 text-sm text-gray-600">
              {worker.headline && <p>{worker.headline}</p>}
              {worker.serviceAreas.length > 0 && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{t('Works in')}: {worker.serviceAreas.join(', ')}</span>
                </div>
              )}
              {worker.responseTime && (
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {worker.responseTime}
                </div>
              )}
              {!worker.verified && <p className="text-amber-700">{t('Not yet verified by Servync')}</p>}
            </div>
          )}
          <Button
            variant="ghost"
            size="sm"
            onClick={(e) => {
              e.stopPropagation(); // Prevent card click/drag
              setIsExpanded(!isExpanded);
            }}
            className="text-blue-600 p-0 h-auto hover:bg-transparent"
          >
            {isExpanded ? t('Show less') : t('Show more details')}
          </Button>
        </div>

        {/* Section 5: Action Buttons */}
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
            {t("Skip")}
          </Button>
          <Button 
            variant="outline"
            className="flex items-center justify-center gap-2 z-20 relative"
            onClick={handleViewProfile}
            type="button"
          >
            <Eye className="w-4 h-4" />
            {t("View Profile")}
          </Button>
          <Button 
            className="flex-1 flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-600"
            onClick={(e) => {
              e.stopPropagation();
              handleSwipe('right');
            }}
          >
            <Heart className="w-4 h-4" />
            {t("Request")}
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default WorkerCard;
