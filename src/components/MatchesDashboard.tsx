import { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { MapPin, Clock, Star, Phone, Check, X as XIcon, CheckCircle as CheckCircleIcon } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ListItemSkeleton from '@/components/ListItemSkeleton';
import { supabase } from '@/integrations/supabase/client';
import { useTranslate } from '@/utils/translate';
import { useLanguage } from '@/context/LanguageContext';
import type { MyMatchRow } from '@/types/worker';

interface MatchesDashboardProps {
  userType: 'customer' | 'worker';
}

type Status = 'pending' | 'accepted' | 'declined' | 'cancelled' | 'completed';

const STATUS_STYLE: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800',
  accepted: 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
  declined: 'bg-gray-100 text-gray-700',
  cancelled: 'bg-gray-100 text-gray-700',
};

const STATUS_LABEL: Record<string, string> = {
  pending: 'Waiting for worker',
  accepted: 'Accepted',
  completed: 'Completed',
  declined: 'Declined',
  cancelled: 'Cancelled',
};

// Open requests first, then finished ones; newest first inside each group.
const STATUS_ORDER: Record<string, number> = { accepted: 0, pending: 1, completed: 2, declined: 3, cancelled: 4 };

/** Job requests between customers and workers, with the actions each side can take. */
const MatchesDashboard = ({ userType }: MatchesDashboardProps) => {
  const { toast } = useToast();
  const t = useTranslate();
  const { language } = useLanguage();
  const queryClient = useQueryClient();
  const [busyId, setBusyId] = useState<string | null>(null);
  const [reviewFor, setReviewFor] = useState<MyMatchRow | null>(null);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [savingReview, setSavingReview] = useState(false);

  const { data: allMatches = [], isLoading, error } = useQuery({
    queryKey: ['my_matches'],
    queryFn: async () => {
      const { data, error } = await supabase.from('my_matches').select('*').order('created_at', { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  const matches = allMatches
    .filter(m => m.my_role === userType)
    .sort((a, b) => (STATUS_ORDER[a.status] ?? 9) - (STATUS_ORDER[b.status] ?? 9));

  const setStatus = async (match: MyMatchRow, status: Status) => {
    setBusyId(match.id);
    const { error } = await supabase.from('matches').update({ status }).eq('id', match.id);
    setBusyId(null);
    if (error) {
      toast({ title: t('Error'), description: t('Could not update this request.'), variant: 'destructive' });
      return;
    }
    queryClient.invalidateQueries({ queryKey: ['my_matches'] });
    queryClient.invalidateQueries({ queryKey: ['public_workers'] });
    if (status === 'completed') {
      openReview(match);
    }
  };

  const openReview = (match: MyMatchRow) => {
    setRating(0);
    setComment('');
    setReviewFor(match);
  };

  const submitReview = async () => {
    if (!reviewFor || rating < 1) return;
    setSavingReview(true);
    const { error } = await supabase.from('reviews').insert({
      match_id: reviewFor.id,
      worker_id: reviewFor.worker_id,
      customer_id: reviewFor.customer_id,
      rating,
      comment: comment.trim() || null,
    });
    setSavingReview(false);
    if (error) {
      toast({ title: t('Error'), description: t('Could not save your review.'), variant: 'destructive' });
      return;
    }
    toast({ title: t('Thank you!'), description: t('Your review helps other customers choose reliable workers.') });
    setReviewFor(null);
    queryClient.invalidateQueries({ queryKey: ['my_matches'] });
    queryClient.invalidateQueries({ queryKey: ['public_workers'] });
    queryClient.invalidateQueries({ queryKey: ['public_worker', reviewFor.worker_id] });
  };

  const formatDate = (iso: string | null) =>
    iso ? new Date(iso).toLocaleDateString(language === 'fr' ? 'fr-MU' : 'en-GB', { day: 'numeric', month: 'short' }) : '';

  const openCount = matches.filter(m => m.status === 'pending' || m.status === 'accepted').length;

  return (
    <div className="space-y-4">
      <div className="text-center pt-4 pb-2">
        <h2 className="text-xl font-semibold text-gray-900 mb-1">
          {userType === 'customer' ? t('Your requests to workers') : t('Requests from customers')}
        </h2>
        {!isLoading && <p className="text-gray-600 text-sm">{t('{count} open', { count: openCount })}</p>}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => <ListItemSkeleton key={i} />)}
        </div>
      ) : error ? (
        <Card className="p-8 text-center text-red-600">{t('Could not load your requests. Please refresh the page.')}</Card>
      ) : matches.length === 0 ? (
        <Card className="p-8 text-center">
          <CheckCircleIcon className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">{t('No requests yet')}</h3>
          <p className="text-gray-600">
            {userType === 'customer'
              ? t('Find a worker and tap Request to send them a job.')
              : t('Customers will send you requests once your profile is visible.')}
          </p>
        </Card>
      ) : (
        <div className="space-y-4">
          {matches.map(match => {
            const busy = busyId === match.id;
            return (
              <Card key={match.id} className={`p-4 ${match.status === 'accepted' ? 'border-l-4 border-blue-500' : ''}`}>
                <div className="flex items-start gap-3">
                  {match.other_avatar_url ? (
                    <img src={match.other_avatar_url} alt="" className="w-12 h-12 rounded-full object-cover" />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-semibold" aria-hidden>
                      {match.other_name.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900 truncate">{match.other_name}</h3>
                      <Badge className={STATUS_STYLE[match.status] ?? STATUS_STYLE.pending}>
                        {t(STATUS_LABEL[match.status] ?? match.status)}
                      </Badge>
                    </div>
                    <p className="text-gray-800 font-medium">{match.job_title}</p>
                    {match.job_description && <p className="text-sm text-gray-600 mt-1">{match.job_description}</p>}
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-600 mt-2">
                      {match.location && (
                        <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{match.location}</span>
                      )}
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{formatDate(match.created_at)}</span>
                      {match.price && <span className="font-semibold text-green-700">{match.price}</span>}
                    </div>

                    <div className="flex flex-wrap gap-2 mt-3">
                      {match.other_phone && (
                        <Button asChild size="sm" variant="outline">
                          <a href={`tel:${match.other_phone.replace(/\s+/g, '')}`} className="flex items-center gap-1.5">
                            <Phone className="w-4 h-4" /> {match.other_phone}
                          </a>
                        </Button>
                      )}
                      {userType === 'worker' && match.status === 'pending' && (
                        <>
                          <Button size="sm" disabled={busy} onClick={() => setStatus(match, 'accepted')} className="flex items-center gap-1.5">
                            <Check className="w-4 h-4" /> {t('Accept')}
                          </Button>
                          <Button size="sm" variant="outline" disabled={busy} onClick={() => setStatus(match, 'declined')} className="flex items-center gap-1.5 text-red-600 border-red-300 hover:bg-red-50">
                            <XIcon className="w-4 h-4" /> {t('Decline')}
                          </Button>
                        </>
                      )}
                      {userType === 'customer' && match.status === 'accepted' && (
                        <Button size="sm" disabled={busy} onClick={() => setStatus(match, 'completed')} className="flex items-center gap-1.5 bg-green-600 hover:bg-green-700">
                          <CheckCircleIcon className="w-4 h-4" /> {t('Job done')}
                        </Button>
                      )}
                      {userType === 'customer' && (match.status === 'pending' || match.status === 'accepted') && (
                        <Button size="sm" variant="outline" disabled={busy} onClick={() => setStatus(match, 'cancelled')} className="flex items-center gap-1.5 text-red-600 border-red-300 hover:bg-red-50">
                          <XIcon className="w-4 h-4" /> {t('Cancel request')}
                        </Button>
                      )}
                      {userType === 'customer' && match.status === 'completed' && !match.has_review && (
                        <Button size="sm" onClick={() => openReview(match)} className="flex items-center gap-1.5">
                          <Star className="w-4 h-4" /> {t('Leave a review')}
                        </Button>
                      )}
                    </div>
                    {match.status === 'pending' && userType === 'customer' && (
                      <p className="text-xs text-gray-500 mt-2">{t("You'll see the worker's phone number once they accept.")}</p>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog open={!!reviewFor} onOpenChange={open => !open && setReviewFor(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{t('How did {name} do?', { name: reviewFor?.other_name ?? '' })}</DialogTitle>
            <DialogDescription>{reviewFor?.job_title}</DialogDescription>
          </DialogHeader>
          <div className="flex justify-center gap-1 py-2" role="radiogroup" aria-label={t('Rating')}>
            {[1, 2, 3, 4, 5].map(n => (
              <button
                key={n}
                type="button"
                role="radio"
                aria-checked={rating === n}
                aria-label={`${n}`}
                onClick={() => setRating(n)}
                className="p-1"
              >
                <Star className={`w-8 h-8 ${n <= rating ? 'text-yellow-500 fill-current' : 'text-gray-300'}`} />
              </button>
            ))}
          </div>
          <Textarea
            rows={3}
            maxLength={2000}
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder={t('Was the worker on time? Was the work well done? Fair price?')}
          />
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setReviewFor(null)}>{t('Later')}</Button>
            <Button onClick={submitReview} disabled={rating < 1 || savingReview}>
              {savingReview ? t('Saving...') : t('Post review')}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default MatchesDashboard;
