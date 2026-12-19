import { useEffect, useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useTranslate } from '@/utils/translate';
import { SKILL_KEYS } from '@/types/worker';
import AvatarUpload from './AvatarUpload';
import ImageUpload from './ImageUpload';

interface WorkerProfileEditModalProps {
  userId: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  onProfileUpdated?: () => void;
}

const emptyForm = {
  full_name: '',
  phone: '',
  location: '',
  avatar_url: '',
  headline: '',
  bio: '',
  skills: [] as string[],
  service_areas: '',
  hourly_rate: '',
  rate_unit: 'hour',
  years_experience: '',
  gallery_urls: [] as string[],
  is_published: false,
};

const RATE_UNITS = [
  { value: 'hour', label: 'per hour' },
  { value: 'day', label: 'per day' },
  { value: 'job', label: 'per job' },
];

/** Edits the basic profile (profiles) and the public worker profile (worker_profiles). */
const WorkerProfileEditModal = ({ userId, open, setOpen, onProfileUpdated }: WorkerProfileEditModalProps) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const { toast } = useToast();
  const t = useTranslate();
  const queryClient = useQueryClient();

  useEffect(() => {
    const load = async () => {
      if (!userId) return;
      const [{ data: p, error: pErr }, { data: w, error: wErr }] = await Promise.all([
        supabase.from('profiles').select('full_name, phone, location, avatar_url').eq('id', userId).maybeSingle(),
        supabase.from('worker_profiles').select('*').eq('id', userId).maybeSingle(),
      ]);
      if (pErr || wErr) {
        toast({ title: t('Error'), description: t('Failed to load profile info.'), variant: 'destructive' });
      }
      setForm({
        full_name: p?.full_name || '',
        phone: p?.phone || '',
        location: p?.location || '',
        avatar_url: p?.avatar_url || '',
        headline: w?.headline || '',
        bio: w?.bio || '',
        skills: w?.skills || [],
        service_areas: (w?.service_areas || []).join(', '),
        hourly_rate: w?.hourly_rate != null ? String(w.hourly_rate) : '',
        rate_unit: w?.rate_unit || 'hour',
        years_experience: w?.years_experience != null ? String(w.years_experience) : '',
        gallery_urls: w?.gallery_urls || [],
        is_published: w?.is_published ?? false,
      });
    };
    if (open) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, userId]);

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) =>
    setForm(prev => ({ ...prev, [key]: value }));

  const toggleSkill = (skill: string) =>
    set('skills', form.skills.includes(skill) ? form.skills.filter(s => s !== skill) : [...form.skills, skill]);

  const toInt = (v: string) => {
    const n = parseInt(v.replace(/[^0-9]/g, ''), 10);
    return Number.isFinite(n) ? n : null;
  };

  const missingForPublish = () => {
    const missing: string[] = [];
    if (!form.full_name.trim()) missing.push(t('Full Name'));
    if (!form.phone.trim()) missing.push(t('Phone'));
    if (form.skills.length === 0) missing.push(t('Trades'));
    if (!form.service_areas.trim()) missing.push(t('Areas you cover'));
    return missing;
  };

  const handleSave = async () => {
    if (form.is_published) {
      const missing = missingForPublish();
      if (missing.length) {
        toast({
          title: t('Complete your profile first'),
          description: t('Needed to show your profile: {fields}', { fields: missing.join(', ') }),
          variant: 'destructive',
        });
        return;
      }
    }
    setLoading(true);
    const { error: pErr } = await supabase
      .from('profiles')
      .update({
        full_name: form.full_name.trim(),
        phone: form.phone.trim(),
        location: form.location.trim(),
        avatar_url: form.avatar_url,
      })
      .eq('id', userId);

    const areas = form.service_areas.split(',').map(a => a.trim()).filter(Boolean);
    const { error: wErr } = await supabase.from('worker_profiles').upsert({
      id: userId,
      headline: form.headline.trim() || null,
      bio: form.bio.trim() || null,
      skills: form.skills,
      service_areas: areas,
      hourly_rate: toInt(form.hourly_rate),
      rate_unit: form.rate_unit,
      years_experience: toInt(form.years_experience),
      gallery_urls: form.gallery_urls,
      is_published: form.is_published,
    });
    setLoading(false);

    if (pErr || wErr) {
      toast({ title: t('Error'), description: t('Failed to update profile.'), variant: 'destructive' });
      return;
    }
    toast({
      title: t('Profile updated'),
      description: form.is_published ? t('Customers can now find you.') : t('Your profile is saved but hidden from customers.'),
    });
    queryClient.invalidateQueries({ queryKey: ['public_workers'] });
    queryClient.invalidateQueries({ queryKey: ['my_worker_profile'] });
    setOpen(false);
    onProfileUpdated?.();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{t('Your worker profile')}</DialogTitle>
          <DialogDescription>{t('This is what customers see when they search for workers.')}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex flex-col items-center">
            <AvatarUpload
              userId={userId}
              currentAvatar={form.avatar_url}
              onAvatarUpdate={(url: string) => set('avatar_url', url)}
              size="lg"
            />
          </div>
          <div>
            <Label htmlFor="full_name">{t('Full Name')}</Label>
            <Input id="full_name" value={form.full_name} onChange={e => set('full_name', e.target.value)} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="phone">{t('Phone')}</Label>
              <Input id="phone" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="5xxx xxxx" />
            </div>
            <div>
              <Label htmlFor="location">{t('Home town')}</Label>
              <Input id="location" value={form.location} onChange={e => set('location', e.target.value)} />
            </div>
          </div>
          <p className="text-xs text-gray-500 -mt-2">{t('Your phone number is only shared with customers whose request you accept.')}</p>

          <div>
            <Label>{t('Trades')}</Label>
            <div className="flex flex-wrap gap-2 mt-1">
              {SKILL_KEYS.map(skill => (
                <Badge
                  key={skill}
                  role="checkbox"
                  aria-checked={form.skills.includes(skill)}
                  tabIndex={0}
                  onClick={() => toggleSkill(skill)}
                  onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), toggleSkill(skill))}
                  variant={form.skills.includes(skill) ? 'default' : 'outline'}
                  className="cursor-pointer select-none"
                >
                  {t(skill)}
                </Badge>
              ))}
            </div>
          </div>
          <div>
            <Label htmlFor="areas">{t('Areas you cover')}</Label>
            <Input id="areas" value={form.service_areas} onChange={e => set('service_areas', e.target.value)} placeholder="Quatre Bornes, Rose Hill, Vacoas" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-1">
              <Label htmlFor="rate">{t('Rate (Rs)')}</Label>
              <Input id="rate" inputMode="numeric" value={form.hourly_rate} onChange={e => set('hourly_rate', e.target.value)} />
            </div>
            <div className="col-span-1">
              <Label htmlFor="unit">{t('Per')}</Label>
              <select
                id="unit"
                value={form.rate_unit}
                onChange={e => set('rate_unit', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                {RATE_UNITS.map(u => <option key={u.value} value={u.value}>{t(u.label)}</option>)}
              </select>
            </div>
            <div className="col-span-1">
              <Label htmlFor="years">{t('Years exp.')}</Label>
              <Input id="years" inputMode="numeric" value={form.years_experience} onChange={e => set('years_experience', e.target.value)} />
            </div>
          </div>
          <div>
            <Label htmlFor="headline">{t('Short headline')}</Label>
            <Input id="headline" value={form.headline} maxLength={120} onChange={e => set('headline', e.target.value)} placeholder={t('e.g. Licensed plumber, 10 years in Plaines Wilhems')} />
          </div>
          <div>
            <Label htmlFor="bio">{t('About you and your work')}</Label>
            <Textarea id="bio" rows={4} maxLength={2000} value={form.bio} onChange={e => set('bio', e.target.value)} />
          </div>
          <div>
            <Label>{t('Photos of your work')}</Label>
            <ImageUpload
              bucket="job-media"
              folder={`workers/${userId}`}
              accept="image/*"
              maxFiles={8}
              existingUrls={form.gallery_urls}
              onUpload={(url: string) => setForm(prev => ({ ...prev, gallery_urls: [...prev.gallery_urls, url] }))}
              onRemove={(url: string) => setForm(prev => ({ ...prev, gallery_urls: prev.gallery_urls.filter(u => u !== url) }))}
            />
          </div>
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="font-medium text-sm">{t('Show my profile to customers')}</p>
              <p className="text-xs text-gray-500">{t('You can hide it again at any time.')}</p>
            </div>
            <Switch checked={form.is_published} onCheckedChange={v => set('is_published', v)} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} disabled={loading}>
              {t('Cancel')}
            </Button>
            <Button type="button" onClick={handleSave} disabled={loading}>
              {loading ? t('Saving...') : t('Save Changes')}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default WorkerProfileEditModal;
