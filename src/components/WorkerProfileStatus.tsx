import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ShieldCheck, ShieldAlert, Clock, EyeOff, UserPlus } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from '@/utils/translate';
import WorkerProfileEditModal from '@/components/WorkerProfileEditModal';

/** Shown on the worker side: profile set-up, visibility and verification status. */
const WorkerProfileStatus = ({ userId }: { userId: string | null }) => {
  const t = useTranslate();
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState(false);

  const { data: profile, isLoading } = useQuery({
    queryKey: ['my_worker_profile', userId],
    enabled: !!userId,
    queryFn: async () => {
      const { data, error } = await supabase.from('worker_profiles').select('*').eq('id', userId!).maybeSingle();
      if (error) throw error;
      return data;
    },
  });

  if (!userId) {
    return (
      <Card className="p-4 flex items-start gap-3 bg-blue-50 border-blue-200">
        <UserPlus className="w-6 h-6 text-blue-600 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="font-medium">{t('Are you a tradesperson?')}</p>
          <p className="text-sm text-gray-600 mb-2">{t('Create a free profile so customers near you can find and hire you.')}</p>
          <Button size="sm" onClick={() => navigate('/auth')}>{t('Sign up as a worker')}</Button>
        </div>
      </Card>
    );
  }

  if (isLoading) return null;

  const requestVerification = async () => {
    const { error } = await supabase.from('worker_profiles').update({ verification_status: 'pending' }).eq('id', userId);
    if (error) {
      toast({ title: t('Error'), description: t('Could not send your verification request.'), variant: 'destructive' });
      return;
    }
    toast({ title: t('Verification requested'), description: t('The Servync team will contact you to check your ID and references.') });
    queryClient.invalidateQueries({ queryKey: ['my_worker_profile', userId] });
  };

  let icon = <EyeOff className="w-6 h-6 text-gray-500" />;
  let title = t('Set up your worker profile');
  let text = t('Add your trades, the areas you cover and your rates. Customers cannot see you until you do.');
  let showVerify = false;

  if (profile) {
    if (!profile.is_published) {
      title = t('Your profile is hidden');
      text = t('Turn on "Show my profile to customers" to start receiving requests.');
    } else if (profile.verification_status === 'verified') {
      icon = <ShieldCheck className="w-6 h-6 text-green-600" />;
      title = t('You are verified');
      text = t('Customers see the Verified badge on your profile.');
    } else if (profile.verification_status === 'pending') {
      icon = <Clock className="w-6 h-6 text-blue-600" />;
      title = t('Verification in progress');
      text = t('The Servync team will contact you to check your ID and references.');
    } else {
      icon = <ShieldAlert className="w-6 h-6 text-amber-600" />;
      title = t('Your profile is live, but not verified');
      text = profile.verification_status === 'rejected'
        ? t('Your last verification was not approved. Contact us, then request it again.')
        : t('Verified workers get more requests. Ask us to check your ID, police certificate and references.');
      showVerify = true;
    }
  }

  return (
    <>
      <Card className="p-4 flex items-start gap-3">
        <div className="flex-shrink-0 mt-0.5">{icon}</div>
        <div className="flex-1">
          <p className="font-medium">{title}</p>
          <p className="text-sm text-gray-600 mb-2">{text}</p>
          <div className="flex flex-wrap gap-2">
            <Button size="sm" variant={profile ? 'outline' : 'default'} onClick={() => setEditing(true)}>
              {profile ? t('Edit my profile') : t('Set up my profile')}
            </Button>
            {profile?.is_published && (
              <Button size="sm" variant="outline" onClick={() => navigate(`/worker/${userId}`)}>
                {t('See my public profile')}
              </Button>
            )}
            {showVerify && (
              <Button size="sm" onClick={requestVerification}>{t('Request verification')}</Button>
            )}
          </div>
        </div>
      </Card>
      <WorkerProfileEditModal userId={userId} open={editing} setOpen={setEditing} />
    </>
  );
};

export default WorkerProfileStatus;
