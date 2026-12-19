import { Card, CardContent } from "@/components/ui/card";
import { Briefcase, Calendar, CheckCircle, MapPin } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useTranslate } from "@/utils/translate";
import type { WorkerProfileData } from './WorkerProfile'; // Import the type

export interface WorkerProfileAboutProps {
  worker: WorkerProfileData; // Use the specific type
}

const WorkerProfileAbout = ({ worker }: WorkerProfileAboutProps) => {
  const { language } = useLanguage();
  const t = useTranslate();

  return (
    <div> {/* Outer div */}
      {/* New "About" section */}
      <Card className="mb-6">
        <CardContent className="p-6">
          <h2 className="text-2xl font-semibold mb-4">
            {t('About')} {worker.name}
          </h2>
          <p className="text-gray-700 leading-relaxed">
            {worker.description || t('No description available.')}
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6"> {/* Grid div */}
        <Card> {/* Services card */}
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">{t('Services Offered')}</h3>
            <ul className="space-y-2">
              {worker.skills.map((service: string, idx: number) => (
                <li key={idx} className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  {t(service)}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card> {/* Pro info card */}
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">{t('Professional Info')}</h3>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>
                  {t('Joined')}{' '}
                  {new Date(worker.joinedAt).toLocaleDateString(language === 'fr' ? 'fr-MU' : 'en-GB', { month: 'long', year: 'numeric' })}
                </span>
              </div>
              {worker.yearsExperience != null && (
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  <span>{t('{years} years of experience', { years: worker.yearsExperience })}</span>
                </div>
              )}
              {worker.serviceAreas.length > 0 && (
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5" />
                  <span>{t('Works in')}: {worker.serviceAreas.join(', ')}</span>
                </div>
              )}
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                <span>{worker.completedJobs} {t('jobs completed')}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> {/* Close grid div */}
    </div> // Close outer div
  );
};

export default WorkerProfileAbout;
