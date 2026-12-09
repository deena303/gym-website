-- ============================================================================
-- Zeus Fitness Studio — Supabase PostgreSQL Schema & Seed Data
-- Run this script in your Supabase Dashboard -> SQL Editor
-- ============================================================================

-- Enable UUID generation
create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Inquiries Table (Trial Bookings, Membership Inquiries & Quick WhatsApp)
-- ----------------------------------------------------------------------------
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  source text not null default 'contact_form' check (source in ('contact_form', 'quick_whatsapp')),
  full_name text not null check (char_length(trim(full_name)) >= 2 and char_length(full_name) <= 100),
  phone text not null check (char_length(phone) <= 24),
  goal text not null default 'General Fitness' check (char_length(goal) <= 60),
  workout_time text not null default 'Evening' check (workout_time in ('Morning', 'Evening')),
  plan text not null default '' check (char_length(plan) <= 80),
  message text not null default '' check (char_length(message) <= 600),
  delivery_mode text not null default 'whatsapp_handoff' check (delivery_mode in ('cloud_api', 'whatsapp_handoff')),
  status text not null default 'new' check (status in ('new', 'contacted', 'scheduled', 'enrolled', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists inquiries_created_at_idx on public.inquiries (created_at desc);
create index if not exists inquiries_status_idx on public.inquiries (status);

alter table public.inquiries enable row level security;

-- Allow public visitors (publishable/anon key) to submit inquiries without exposing existing rows
drop policy if exists "Allow public inquiry submission" on public.inquiries;
create policy "Allow public inquiry submission"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (
    char_length(trim(full_name)) >= 2
    and char_length(message) <= 600
  );

-- Restrict reading and managing inquiries to authenticated staff users
drop policy if exists "Allow authenticated read inquiries" on public.inquiries;
create policy "Allow authenticated read inquiries"
  on public.inquiries
  for select
  to authenticated
  using (true);

drop policy if exists "Allow authenticated update inquiries" on public.inquiries;
create policy "Allow authenticated update inquiries"
  on public.inquiries
  for update
  to authenticated
  using (true)
  with check (true);

-- ----------------------------------------------------------------------------
-- 2. Membership Tiers Table
-- ----------------------------------------------------------------------------
create table if not exists public.membership_tiers (
  id text primary key,
  name text not null,
  duration text not null,
  tagline text not null,
  popular boolean not null default false,
  features text[] not null default '{}',
  cta_label text not null,
  price_inr integer,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.membership_tiers enable row level security;

drop policy if exists "Allow public read active membership tiers" on public.membership_tiers;
create policy "Allow public read active membership tiers"
  on public.membership_tiers
  for select
  to anon, authenticated
  using (is_active = true);

-- ----------------------------------------------------------------------------
-- 3. Member Reviews Table
-- ----------------------------------------------------------------------------
create table if not exists public.member_reviews (
  id text primary key,
  quote text not null,
  author text not null,
  role text not null,
  rating smallint not null default 5 check (rating >= 1 and rating <= 5),
  categories text[] not null default '{}',
  tenure text not null,
  sort_order integer not null default 0,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.member_reviews enable row level security;

drop policy if exists "Allow public read published member reviews" on public.member_reviews;
create policy "Allow public read published member reviews"
  on public.member_reviews
  for select
  to anon, authenticated
  using (is_published = true);

-- ----------------------------------------------------------------------------
-- 4. Training Programs Table
-- ----------------------------------------------------------------------------
create table if not exists public.training_programs (
  id text primary key,
  title text not null,
  cadence text not null,
  primary_zone text not null,
  summary text not null,
  focus_points text[] not null default '{}',
  outcome_metric text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.training_programs enable row level security;

drop policy if exists "Allow public read active training programs" on public.training_programs;
create policy "Allow public read active training programs"
  on public.training_programs
  for select
  to anon, authenticated
  using (is_active = true);

-- ----------------------------------------------------------------------------
-- 5. Seed Initial Studio Data (Idempotent)
-- ----------------------------------------------------------------------------
insert into public.membership_tiers (id, name, duration, tagline, popular, features, cta_label, sort_order)
values
  (
    'monthly',
    'Monthly Foundation',
    '1 Month Pass',
    'Build your training rhythm with complete floor access and guided onboarding.',
    false,
    array[
      'Full access to all imported strength & conditioning zones',
      'Initial movement screen & baseline fitness assessment',
      'Structured starter split tailored to your experience',
      'Flexible morning or evening floor hours until 10:00 PM'
    ],
    'Inquire Monthly Pass',
    1
  ),
  (
    'quarterly',
    'Quarterly Transformation',
    '3 Months Pass',
    'Our signature 90-day commitment built for visible physique and strength shifts.',
    true,
    array[
      'Unlimited access across strength, hypertrophy & turf zones',
      'Customized workout split updated across 3 training phases',
      'Monthly body composition & strength progress check-ins',
      'Foundational nutrition & recovery habit blueprint'
    ],
    'Claim Quarterly Plan',
    2
  ),
  (
    'annual',
    'Annual Elite / Personal Coaching',
    '12 Months / 1-on-1',
    'Long-term mastery with priority trainer oversight and personalized programming.',
    false,
    array[
      'Year-round studio access with priority floor coach support',
      'Periodized strength & hypertrophy roadmap tailored to your goals',
      'Nutrition, supplementation & recovery optimization',
      'Optional dedicated 1-on-1 Personal Training session blocks'
    ],
    'Book Coaching Consultation',
    3
  )
on conflict (id) do update set
  name = excluded.name,
  duration = excluded.duration,
  tagline = excluded.tagline,
  popular = excluded.popular,
  features = excluded.features,
  cta_label = excluded.cta_label,
  sort_order = excluded.sort_order;

insert into public.member_reviews (id, quote, author, role, rating, categories, tenure, sort_order)
values
  (
    'rev-1',
    'All imported equipments..... Gud ambiance to do workout.',
    'Verified Member',
    'Google Review · Kalpakkam',
    5,
    array['Imported Equipment', 'Great Ambiance'],
    'Active Floor Member',
    1
  ),
  (
    'rev-2',
    'Being goin'' for an year now I can say Great place for a gym!',
    'Verified Member',
    'Google Review · 1+ Year Member',
    5,
    array['Great Ambiance', 'Expert Trainers', 'Kind Staff'],
    '12+ Months Consistency',
    2
  ),
  (
    'rev-3',
    'Highly recommend and can''t wait to join again.',
    'Shanu Karmakar',
    'Local Guide · Google Review',
    5,
    array['Kind Staff', 'Great Ambiance', 'Imported Equipment'],
    'Verified Local Guide',
    3
  ),
  (
    'rev-4',
    'Clean racks, smooth cable travel on every imported machine, and trainers who actually check your posture instead of rushing through sets.',
    'Aravindhan R.',
    'Morning Strength Member · Pudupattinam',
    5,
    array['Imported Equipment', 'Expert Trainers', 'Kind Staff'],
    '8 Months Training',
    4
  )
on conflict (id) do update set
  quote = excluded.quote,
  author = excluded.author,
  role = excluded.role,
  rating = excluded.rating,
  categories = excluded.categories,
  tenure = excluded.tenure,
  sort_order = excluded.sort_order;

insert into public.training_programs (id, title, cadence, primary_zone, summary, focus_points, outcome_metric, sort_order)
values
  (
    'hypertrophy',
    'Muscle Hypertrophy',
    '4–5 Days / Week · 60 Min',
    'Hypertrophy & Plate-Loaded Zones',
    'Structured push-pull-legs or upper-lower splits built around progressive overload on imported pin-loaded and converging biomechanics.',
    array[
      'Tracked volume progression across compound and isolation lifts',
      'Controlled eccentric tempo and joint-aligned machine setup',
      'Monthly circumference and lean-mass check-ins'
    ],
    'Measurable strength and lean size gains over 12-week blocks',
    1
  ),
  (
    'fat-loss',
    'Fat Loss & Conditioning',
    '4–6 Days / Week · 50 Min',
    'Conditioning Floor & Circuit Bays',
    'High-output metabolic resistance paired with structured turf conditioning and sustainable calorie targets—engineered to preserve muscle while dropping body fat.',
    array[
      'Full-body compound supersets to keep metabolic demand high',
      'Prowler sled intervals, kettlebell flows, and zone-2 cardio',
      'Practical South Indian & high-protein daily meal guidance'
    ],
    'Consistent weekly waist-to-hip reduction without crash dieting',
    2
  ),
  (
    'strength',
    'Strength Foundations',
    '3–4 Days / Week · 60 Min',
    'Strength & Free-Weight Racks',
    'Ideal for beginners building confidence or lifters refining squat, hinge, press, and pull mechanics under watchful, encouraging floor coaching.',
    array[
      'Form-first onboarding on barbell, dumbbell, and cable patterns',
      'Core bracing, posture alignment, and mobility warm-ups',
      'Zero-intimidation coaching with clear weekly weight milestones'
    ],
    'Confident, pain-free lifting mechanics within the first 30 days',
    3
  ),
  (
    'personal-training',
    '1-on-1 Personal Training',
    'Custom Schedule · Morning or Evening',
    'All Studio Zones · Priority Coach Access',
    'Dedicated private coaching tailored to your schedule, injury history, and transformation deadline—with real-time rep feedback and accountability.',
    array[
      'Comprehensive movement screen and baseline fitness audit',
      'Bespoke workout programming adapted every 4 weeks',
      'Direct trainer accountability on WhatsApp between sessions'
    ],
    'Fastest path to body recomposition, strength PRs, or athletic prep',
    4
  )
on conflict (id) do update set
  title = excluded.title,
  cadence = excluded.cadence,
  primary_zone = excluded.primary_zone,
  summary = excluded.summary,
  focus_points = excluded.focus_points,
  outcome_metric = excluded.outcome_metric,
  sort_order = excluded.sort_order;
