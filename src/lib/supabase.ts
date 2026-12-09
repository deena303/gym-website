import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  MEMBER_REVIEWS,
  MEMBERSHIP_TIERS,
  TRAINING_PROGRAMS,
  type MemberReview,
  type MembershipTier,
  type ReviewHighlight,
  type TrainingProgram,
} from '../data/studioData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabasePublishableKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY
)?.trim();

export const supabase: SupabaseClient | null =
  supabaseUrl && supabasePublishableKey
    ? createClient(supabaseUrl, supabasePublishableKey)
    : null;

interface MembershipTierRow {
  id: string;
  name: string;
  duration: string;
  tagline: string;
  popular: boolean;
  features: string[] | null;
  cta_label: string;
}

interface MemberReviewRow {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  categories: string[] | null;
  tenure: string;
}

interface TrainingProgramRow {
  id: string;
  title: string;
  cadence: string;
  primary_zone: string;
  summary: string;
  focus_points: string[] | null;
  outcome_metric: string;
}

const VALID_REVIEW_CATEGORIES = new Set<Exclude<ReviewHighlight, 'All'>>([
  'Imported Equipment',
  'Kind Staff',
  'Great Ambiance',
  'Expert Trainers',
]);

export async function fetchMembershipTiers(): Promise<MembershipTier[]> {
  if (!supabase) return MEMBERSHIP_TIERS;

  const { data, error } = await supabase
    .from('membership_tiers')
    .select('id, name, duration, tagline, popular, features, cta_label')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return MEMBERSHIP_TIERS;
  }

  return (data as MembershipTierRow[]).map((row) => ({
    id: row.id,
    name: row.name,
    duration: row.duration,
    tagline: row.tagline,
    popular: Boolean(row.popular),
    features: Array.isArray(row.features) ? row.features : [],
    ctaLabel: row.cta_label,
  }));
}

export async function fetchMemberReviews(): Promise<MemberReview[]> {
  if (!supabase) return MEMBER_REVIEWS;

  const { data, error } = await supabase
    .from('member_reviews')
    .select('id, quote, author, role, rating, categories, tenure')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return MEMBER_REVIEWS;
  }

  return (data as MemberReviewRow[]).map((row) => ({
    id: row.id,
    quote: row.quote,
    author: row.author,
    role: row.role,
    rating: Number(row.rating) || 5,
    categories: (Array.isArray(row.categories) ? row.categories : []).filter(
      (cat): cat is Exclude<ReviewHighlight, 'All'> =>
        VALID_REVIEW_CATEGORIES.has(cat as Exclude<ReviewHighlight, 'All'>)
    ),
    tenure: row.tenure,
  }));
}

export async function fetchTrainingPrograms(): Promise<TrainingProgram[]> {
  if (!supabase) return TRAINING_PROGRAMS;

  const { data, error } = await supabase
    .from('training_programs')
    .select('id, title, cadence, primary_zone, summary, focus_points, outcome_metric')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error || !data || data.length === 0) {
    return TRAINING_PROGRAMS;
  }

  return (data as TrainingProgramRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    cadence: row.cadence,
    primaryZone: row.primary_zone,
    summary: row.summary,
    focusPoints: Array.isArray(row.focus_points) ? row.focus_points : [],
    outcomeMetric: row.outcome_metric,
  }));
}
