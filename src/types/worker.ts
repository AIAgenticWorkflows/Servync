import type { Database } from '@/integrations/supabase/types';

export type PublicWorkerRow = Database['public']['Views']['public_workers']['Row'];
export type PublicReviewRow = Database['public']['Views']['public_reviews']['Row'];
export type MyMatchRow = Database['public']['Views']['my_matches']['Row'];
export type WorkerProfileRow = Database['public']['Tables']['worker_profiles']['Row'];

/** Shape used by the worker cards and the search filters. */
export interface Worker {
  id: string;
  name: string;
  rating: number;
  reviewCount: number;
  completedJobs: number;
  skills: string[];
  location: string;
  serviceAreas: string[];
  distance?: string;
  hourlyRate: string;
  avatar: string;
  headline?: string;
  lastJob?: string;
  verified: boolean;
  responseTime?: string;
}

/** Trades a worker can pick. Keys are English; they are translated for display. */
export const SKILL_KEYS = [
  'Plumbing', 'Electrical', 'Cleaning', 'Handyman', 'Gardening', 'Painting',
  'Moving', 'Carpentry', 'Masonry', 'Tiling', 'Roofing', 'Welding',
  'Solar Installation', 'HVAC', 'Cooking',
] as const;

export const formatRate = (amount: number | null, unit: string): string => {
  if (amount == null) return '';
  const suffix = unit === 'day' ? '/day' : unit === 'job' ? '/job' : '/hr';
  return `Rs ${amount}${suffix}`;
};

export const toWorker = (row: PublicWorkerRow): Worker => ({
  id: row.id,
  name: row.full_name,
  rating: Number(row.avg_rating) || 0,
  reviewCount: row.review_count ?? 0,
  completedJobs: row.completed_jobs ?? 0,
  skills: row.skills ?? [],
  location: row.location ?? '',
  serviceAreas: row.service_areas ?? [],
  hourlyRate: formatRate(row.hourly_rate, row.rate_unit),
  avatar: row.avatar_url ?? '',
  headline: row.headline ?? undefined,
  verified: row.is_verified,
});
