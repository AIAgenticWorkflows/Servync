import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from '@/utils/translate';

export interface RequestTarget {
  id: string;
  name: string;
  skills: string[];
  location?: string;
}

interface Props {
  worker: RequestTarget | null;
  customerId: string;
  onClose: () => void;
  onSent?: (workerId: string) => void;
}

/** Lets a signed-in customer send a job request to a worker (creates a "pending" match). */
const RequestWorkerDialog = ({ worker, customerId, onClose, onSent }: Props) => {
  const t = useTranslate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [budget, setBudget] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (worker) {
      setTitle(worker.skills[0] ? `${t(worker.skills[0])}: ` : '');
      setDescription('');
      setLocation(worker.location ?? '');
      setBudget('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [worker?.id]);

  const send = async () => {
    if (!worker || !title.trim()) return;
    setSending(true);
    const { error } = await supabase.from('matches').insert({
      customer_id: customerId,
      worker_id: worker.id,
      job_title: title.trim(),
      job_description: description.trim() || null,
      location: location.trim() || null,
      price: budget.trim() || null,
      status: 'pending',
    });
    setSending(false);
    if (error) {
      toast({ title: t('Error'), description: t('Could not send your request. Please try again.'), variant: 'destructive' });
      return;
    }
    toast({ title: t('Request sent'), description: t('{name} will see your request in their Matches.', { name: worker.name }) });
    queryClient.invalidateQueries({ queryKey: ['my_matches'] });
    onSent?.(worker.id);
    onClose();
  };

  return (
    <Dialog open={!!worker} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{t('Request {name}', { name: worker?.name ?? '' })}</DialogTitle>
          <DialogDescription>
            {t('Describe the job. Phone numbers are shared once the worker accepts.')}
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label htmlFor="req-title">{t('What do you need done?')}</Label>
            <Input id="req-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
          </div>
          <div>
            <Label htmlFor="req-desc">{t('Details')}</Label>
            <Textarea id="req-desc" value={description} onChange={(e) => setDescription(e.target.value)} rows={3} maxLength={2000} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="req-loc">{t('Location')}</Label>
              <Input id="req-loc" value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="req-budget">{t('Budget (optional)')}</Label>
              <Input id="req-budget" value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="Rs" />
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={onClose} disabled={sending}>{t('Cancel')}</Button>
            <Button onClick={send} disabled={sending || !title.trim()}>
              {sending ? t('Sending...') : t('Send Request')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default RequestWorkerDialog;
