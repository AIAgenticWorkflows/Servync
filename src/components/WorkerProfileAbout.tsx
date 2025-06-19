import { Card, CardContent } from "@/components/ui/card";
import { Award, Calendar, CheckCircle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
            {worker.description?.[language] ? t(worker.description[language]) : t('No description available.')}
          </p>
        </CardContent>
      </Card>

      <div className="grid md:grid-cols-2 gap-6"> {/* Grid div */}
        <Card> {/* Services card */}
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">{t('Services Offered')}</h3>
            <ul className="space-y-2">
              {worker.services[language].map((service: string, idx: number) => (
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
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600">{t.tJoinedDate(worker.joinedDate)}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-gray-600" />
                <span className="text-sm text-gray-600">{t.tSchedule(worker.workingHours)}</span>
              </div>
              <div className="mt-4">
                <h4 className="font-medium mb-2 flex items-center gap-2">
                  <Award className="w-4 h-4 text-yellow-600" />
                  {t('Certifications')}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {worker.certifications.map((cert: string, idx: number) => (
                    <Badge key={idx} variant="outline">
                      {t(cert)}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div> {/* Close grid div */}
    </div> // Close outer div
  );
};

export default WorkerProfileAbout;
