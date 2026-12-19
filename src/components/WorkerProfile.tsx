import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/useAuth';
import { ArrowLeft } from 'lucide-react';
import { useTranslate } from '@/utils/translate';
import { supabase } from '@/integrations/supabase/client';
import { formatRate } from '@/types/worker';
import WorkerProfileHeader from '@/components/WorkerProfileHeader';
import WorkerProfileAbout from '@/components/WorkerProfileAbout';
import WorkerProfileReviews from '@/components/WorkerProfileReviews';
import WorkerProfileGallery from '@/components/WorkerProfileGallery';
import WorkerProfileHeaderSkeleton from '@/components/WorkerProfileHeaderSkeleton';
import WorkerProfileAboutSkeleton from '@/components/WorkerProfileAboutSkeleton';
import ListItemSkeleton from '@/components/ListItemSkeleton';
import RequestWorkerDialog, { type RequestTarget } from '@/components/RequestWorkerDialog';

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
}

export interface WorkerProfileData {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  skills: string[];
  location: string;
  serviceAreas: string[];
  hourlyRate: string;
  avatar: string;
  verified: boolean;
  headline: string;
  description: string;
  joinedAt: string;
  yearsExperience: number | null;
  gallery: string[];
  reviews: Review[];
}

const fetchWorker = async (id: string): Promise<WorkerProfileData | null> => {
  const [{ data: w, error }, { data: reviews }] = await Promise.all([
    supabase.from('public_workers').select('*').eq('id', id).maybeSingle(),
    supabase.from('public_reviews').select('*').eq('worker_id', id).order('created_at', { ascending: false }),
  ]);
  if (error) throw error;
  if (!w) return null;
  return {
    id: w.id,
    name: w.full_name,
    rating: Number(w.avg_rating) || 0,
    reviewCount: w.review_count,
    completedJobs: w.completed_jobs,
    skills: w.skills ?? [],
    location: w.location ?? '',
    serviceAreas: w.service_areas ?? [],
    hourlyRate: formatRate(w.hourly_rate, w.rate_unit),
    avatar: w.avatar_url ?? '',
    verified: w.is_verified,
    headline: w.headline ?? '',
    description: w.bio ?? '',
    joinedAt: w.joined_at,
    yearsExperience: w.years_experience,
    gallery: w.gallery_urls ?? [],
    reviews: (reviews ?? []).map(r => ({
      id: r.id,
      name: r.reviewer_name,
      rating: r.rating,
      date: r.created_at,
      comment: r.comment ?? '',
    })),
  };
};

const WorkerProfile = () => {
  const { workerId = '' } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const { user } = useAuth();
  const t = useTranslate();
  const [activeTab, setActiveTab] = useState<'about' | 'reviews' | 'gallery'>('about');
  const [requestTarget, setRequestTarget] = useState<RequestTarget | null>(null);

  const { data: worker, isLoading } = useQuery({
    queryKey: ['public_worker', workerId],
    queryFn: () => fetchWorker(workerId),
    enabled: !!workerId,
  });

  if (!isLoading && !worker) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-xl font-semibold mb-4">{t('Worker Not Found')}</h2>
          <Button onClick={() => navigate('/')}>{t('Back to Home')}</Button>
        </Card>
      </div>
    );
  }

  const handleContactWorker = () => {
    if (!worker) return;
    if (!user) {
      toast({ title: t('Login Required'), description: t('Please log in to send a request.') });
      navigate('/auth');
      return;
    }
    if (user.id === worker.id) {
      toast({ title: t("That's you!"), description: t('You cannot send a request to yourself.') });
      return;
    }
    setRequestTarget({ id: worker.id, name: worker.name, skills: worker.skills, location: worker.location });
  };

  const tabClass = (tab: typeof activeTab) =>
    `px-4 py-2 font-medium border-b-2 transition-colors ${
      activeTab === tab ? 'border-blue-600 text-blue-600' : 'border-transparent text-gray-600 hover:text-gray-900'
    }`;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => navigate('/')} className="flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            {t('Back')}
          </Button>
        </div>
      </div>

      {user && (
        <RequestWorkerDialog worker={requestTarget} customerId={user.id} onClose={() => setRequestTarget(null)} />
      )}

      <div className="max-w-4xl mx-auto px-4 py-6">
        {isLoading || !worker ? (
          <>
            <Card className="mb-6 p-6">
              <WorkerProfileHeaderSkeleton />
            </Card>
            {activeTab === 'about' ? (
              <WorkerProfileAboutSkeleton />
            ) : (
              <Card className="p-6">
                <Skeleton className="h-40 w-full" />
                <ListItemSkeleton />
              </Card>
            )}
          </>
        ) : (
          <>
            <Card className="mb-6">
              <div className="p-6">
                <WorkerProfileHeader worker={worker} onContact={handleContactWorker} />
              </div>
            </Card>

            <div className="mb-6">
              <div className="flex border-b">
                <button onClick={() => setActiveTab('about')} className={tabClass('about')}>
                  {t('About')}
                </button>
                <button onClick={() => setActiveTab('reviews')} className={tabClass('reviews')}>
                  {t('Reviews')} ({worker.reviewCount})
                </button>
                <button onClick={() => setActiveTab('gallery')} className={tabClass('gallery')}>
                  {t('Gallery')}
                </button>
              </div>
            </div>

            {activeTab === 'about' && <WorkerProfileAbout worker={worker} />}
            {activeTab === 'reviews' && <WorkerProfileReviews worker={worker} />}
            {activeTab === 'gallery' && <WorkerProfileGallery worker={worker} />}
          </>
        )}
      </div>
    </div>
  );
};

export default WorkerProfile;
