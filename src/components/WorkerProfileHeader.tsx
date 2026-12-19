
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Users, Star, MapPin, CheckCircle, ShieldCheck, ShieldAlert, Heart } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import { useTranslate } from '@/utils/translate';
import type { WorkerProfileData } from './WorkerProfile'; // Import the type

export interface WorkerProfileHeaderProps {
  worker: WorkerProfileData; // Use the specific type
  onContact: () => void;
}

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

const WorkerProfileHeader = ({ worker, onContact }: WorkerProfileHeaderProps) => {
  const { language } = useLanguage();
  const t = useTranslate();

  return (
    <div className="flex flex-col md:flex-row gap-6">
      <div className="flex flex-col items-center md:items-start">
        <div className="relative mb-4">
          <Avatar className="w-32 h-32">
            <AvatarImage src={worker.avatar} alt={`Avatar of ${worker.name}`} /> {/* Improved alt text */}
            <AvatarFallback>{worker.name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          {worker.verified && (
            <CheckCircle className="absolute -bottom-2 -right-2 w-8 h-8 text-green-500 bg-white rounded-full p-1" />
          )}
        </div>
        <Badge variant="secondary" className="mb-2">
          <Users className="w-3 h-3 mr-1" />
          {worker.completedJobs} {t('jobs completed')}
        </Badge>
      </div>

      <div className="flex-1">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">{worker.name}</h1>
            <div className="flex items-center gap-4 mb-3">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 text-yellow-500 fill-current" />
                {worker.reviewCount > 0 ? (
                  <>
                    <span className="font-semibold">{worker.rating.toFixed(1)}</span>
                    <span className="text-gray-600">({worker.reviewCount} {t('Reviews')})</span>
                  </>
                ) : (
                  <span className="text-gray-600">{t('New on Servync')}</span>
                )}
              </div>
              <div className="flex items-center gap-1 text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{t(worker.location)}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            {worker.hourlyRate && (
              <div className="text-3xl font-bold text-blue-600 mb-2">{worker.hourlyRate}</div>
            )}
            {worker.verified ? (
              <div className="flex items-center gap-1 text-sm text-green-700 md:justify-end">
                <ShieldCheck className="w-4 h-4" />
                {t('Verified by Servync')}
              </div>
            ) : (
              <div className="flex items-center gap-1 text-sm text-amber-700 md:justify-end">
                <ShieldAlert className="w-4 h-4" />
                {t('Not yet verified by Servync')}
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {worker.skills.map((skill: string, index: number) => (
            <Badge key={index} className={getSkillColor(skill)}>
              {t(skill)}
            </Badge>
          ))}
        </div>

        {worker.headline && <p className="text-gray-700 mb-4">{worker.headline}</p>}

        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            onClick={onContact}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
          >
            <Heart className="w-4 h-4" />
            {t('Send Request')}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfileHeader;
