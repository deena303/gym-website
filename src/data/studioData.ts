export const STUDIO_INFO = {
  name: 'Zeus Fitness Studio',
  tamilName: 'ஜீயஸ் பிட்னஸ் ஸ்டுடியோ',
  phoneDisplay: '073059 07632',
  phoneIntl: '+91 73059 07632',
  phoneHref: 'tel:+917305907632',
  whatsappNumber: '916382097752',
  whatsappDisplay: '+91 63820 97752',
  whatsappHref: 'tel:+916382097752',
  address:
    '1st Floor, RV Mall, Pudupattinam #100, Bazzar Street, near Bavani Textiles, Pudupattinam, Kalpakkam, Tamil Nadu 603102',
  shortAddress: '1st Floor, RV Mall, Bazzar Street, Pudupattinam, Kalpakkam 603102',
  hours: 'Open Daily · Closes at 10:00 PM',
  plusCode: 'G532+48 Kalpakkam, Tamil Nadu',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=G532%2B48+Kalpakkam+Tamil+Nadu+Zeus+Fitness+Studio',
  reviewsUrl:
    'https://www.google.com/maps/search/?api=1&query=Zeus+Fitness+Studio+Pudupattinam+Kalpakkam',
  rating: '4.9',
  reviewCount: '50+',
} as const;

export const IMAGES = {
  hero: '/src/assets/images/hero_zeus_sanctuary_1796821449671.jpg',
  philosophy: '/src/assets/images/studio_philosophy_floor_1796821452149.jpg',
  strengthZone: '/src/assets/images/zone_strength_racks_1796821452356.jpg',
  hypertrophyZone: '/src/assets/images/zone_hypertrophy_machines_1796821450426.jpg',
  conditioningZone: '/src/assets/images/zone_conditioning_turf_1796821452068.jpg',
} as const;

export const CHAPTERS = [
  { id: 'awakening', num: '01', label: 'The Awakening' },
  { id: 'philosophy', num: '02', label: 'The Philosophy' },
  { id: 'arsenal', num: '03', label: 'The Arsenal' },
  { id: 'proof', num: '04', label: 'The Proof' },
  { id: 'membership', num: '05', label: 'Membership' },
  { id: 'visit', num: '06', label: 'The Destination' },
] as const;

export interface TrainingZone {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  specs: string[];
  spanClass: string;
  aspectClass: string;
}

export const TRAINING_ZONES: TrainingZone[] = [
  {
    id: 'strength-zone',
    index: '01',
    title: 'Strength & Plate-Loaded Zone',
    subtitle: 'Heavy Compound Foundations',
    description:
      'Engineered for maximal force production. Train on commercial power racks, dual-pulley cable crossovers, calibrated Smith machines, and competition-grade knurled Olympic barbells.',
    image: IMAGES.strengthZone,
    specs: [
      'Imported cable crossovers & heavy Smith stations',
      'Full-run urethane dumbbells up to 50 kg',
      'Reinforced power racks & deadlift platforms',
    ],
    spanClass: 'lg:col-span-7',
    aspectClass: 'md:aspect-[4/3] lg:aspect-[16/11]',
  },
  {
    id: 'hypertrophy-zone',
    index: '02',
    title: 'Hypertrophy & Isolation',
    subtitle: 'Biomechanically Calibrated Lines',
    description:
      'Pin-loaded and converging-axis isolation machines designed to match natural joint arcs—maximizing target muscle tension while protecting shoulders, knees, and lower back.',
    image: IMAGES.hypertrophyZone,
    specs: [
      'Converging chest, lat & shoulder press lines',
      'Micro-increment selectorized weight stacks',
      'Precision-angled leg press & hack squat stations',
    ],
    spanClass: 'lg:col-span-5',
    aspectClass: 'md:aspect-[4/3] lg:aspect-[4/3.65]',
  },
  {
    id: 'conditioning-zone',
    index: '03',
    title: 'Conditioning & Functional Floor',
    subtitle: 'Endurance, Mobility & Athletic Drive',
    description:
      'Dedicated indoor turf track and metabolic conditioning bay built for sled drives, kettlebell complexes, battle ropes, and structured heart-rate conditioning blocks.',
    image: IMAGES.conditioningZone,
    specs: [
      'High-density sprint & prowler sled turf lane',
      'Cast-iron kettlebells, medicine balls & plyo boxes',
      'Commercial treadmills, stair climbers & air bikes',
    ],
    spanClass: 'lg:col-span-12',
    aspectClass: 'md:aspect-[16/9] lg:aspect-[21/9]',
  },
];

export interface TrainingProgram {
  id: string;
  title: string;
  cadence: string;
  primaryZone: string;
  summary: string;
  focusPoints: string[];
  outcomeMetric: string;
}

export const TRAINING_PROGRAMS: TrainingProgram[] = [
  {
    id: 'hypertrophy',
    title: 'Muscle Hypertrophy',
    cadence: '4–5 Days / Week · 60 Min',
    primaryZone: 'Hypertrophy & Plate-Loaded Zones',
    summary:
      'Structured push-pull-legs or upper-lower splits built around progressive overload on imported pin-loaded and converging biomechanics.',
    focusPoints: [
      'Tracked volume progression across compound and isolation lifts',
      'Controlled eccentric tempo and joint-aligned machine setup',
      'Monthly circumference and lean-mass check-ins',
    ],
    outcomeMetric: 'Measurable strength and lean size gains over 12-week blocks',
  },
  {
    id: 'fat-loss',
    title: 'Fat Loss & Conditioning',
    cadence: '4–6 Days / Week · 50 Min',
    primaryZone: 'Conditioning Floor & Circuit Bays',
    summary:
      'High-output metabolic resistance paired with structured turf conditioning and sustainable calorie targets—engineered to preserve muscle while dropping body fat.',
    focusPoints: [
      'Full-body compound supersets to keep metabolic demand high',
      'Prowler sled intervals, kettlebell flows, and zone-2 cardio',
      'Practical South Indian & high-protein daily meal guidance',
    ],
    outcomeMetric: 'Consistent weekly waist-to-hip reduction without crash dieting',
  },
  {
    id: 'strength',
    title: 'Strength Foundations',
    cadence: '3–4 Days / Week · 60 Min',
    primaryZone: 'Strength & Free-Weight Racks',
    summary:
      'Ideal for beginners building confidence or lifters refining squat, hinge, press, and pull mechanics under watchful, encouraging floor coaching.',
    focusPoints: [
      'Form-first onboarding on barbell, dumbbell, and cable patterns',
      'Core bracing, posture alignment, and mobility warm-ups',
      'Zero-intimidation coaching with clear weekly weight milestones',
    ],
    outcomeMetric: 'Confident, pain-free lifting mechanics within the first 30 days',
  },
  {
    id: 'personal-training',
    title: '1-on-1 Personal Training',
    cadence: 'Custom Schedule · Morning or Evening',
    primaryZone: 'All Studio Zones · Priority Coach Access',
    summary:
      'Dedicated private coaching tailored to your schedule, injury history, and transformation deadline—with real-time rep feedback and accountability.',
    focusPoints: [
      'Comprehensive movement screen and baseline fitness audit',
      'Bespoke workout programming adapted every 4 weeks',
      'Direct trainer accountability on WhatsApp between sessions',
    ],
    outcomeMetric: 'Fastest path to body recomposition, strength PRs, or athletic prep',
  },
];

export type ReviewHighlight =
  | 'All'
  | 'Imported Equipment'
  | 'Kind Staff'
  | 'Great Ambiance'
  | 'Expert Trainers';

export interface MemberReview {
  id: string;
  quote: string;
  author: string;
  role: string;
  rating: number;
  categories: Exclude<ReviewHighlight, 'All'>[];
  tenure: string;
}

export const REVIEW_HIGHLIGHTS: ReviewHighlight[] = [
  'All',
  'Imported Equipment',
  'Kind Staff',
  'Great Ambiance',
  'Expert Trainers',
];

export const MEMBER_REVIEWS: MemberReview[] = [
  {
    id: 'rev-1',
    quote: 'All imported equipments..... Gud ambiance to do workout.',
    author: 'Verified Member',
    role: 'Google Review · Kalpakkam',
    rating: 5,
    categories: ['Imported Equipment', 'Great Ambiance'],
    tenure: 'Active Floor Member',
  },
  {
    id: 'rev-2',
    quote: "Being goin' for an year now I can say Great place for a gym!",
    author: 'Verified Member',
    role: 'Google Review · 1+ Year Member',
    rating: 5,
    categories: ['Great Ambiance', 'Expert Trainers', 'Kind Staff'],
    tenure: '12+ Months Consistency',
  },
  {
    id: 'rev-3',
    quote: "Highly recommend and can't wait to join again.",
    author: 'Shanu Karmakar',
    role: 'Local Guide · Google Review',
    rating: 5,
    categories: ['Kind Staff', 'Great Ambiance', 'Imported Equipment'],
    tenure: 'Verified Local Guide',
  },
  {
    id: 'rev-4',
    quote:
      'Clean racks, smooth cable travel on every imported machine, and trainers who actually check your posture instead of rushing through sets.',
    author: 'Aravindhan R.',
    role: 'Morning Strength Member · Pudupattinam',
    rating: 5,
    categories: ['Imported Equipment', 'Expert Trainers', 'Kind Staff'],
    tenure: '8 Months Training',
  },
];

export interface MembershipTier {
  id: string;
  name: string;
  duration: string;
  tagline: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
}

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'monthly',
    name: 'Monthly Foundation',
    duration: '1 Month Pass',
    tagline: 'Build your training rhythm with complete floor access and guided onboarding.',
    features: [
      'Full access to all imported strength & conditioning zones',
      'Initial movement screen & baseline fitness assessment',
      'Structured starter split tailored to your experience',
      'Flexible morning or evening floor hours until 10:00 PM',
    ],
    ctaLabel: 'Inquire Monthly Pass',
  },
  {
    id: 'quarterly',
    name: 'Quarterly Transformation',
    duration: '3 Months Pass',
    tagline: 'Our signature 90-day commitment built for visible physique and strength shifts.',
    popular: true,
    features: [
      'Unlimited access across strength, hypertrophy & turf zones',
      'Customized workout split updated across 3 training phases',
      'Monthly body composition & strength progress check-ins',
      'Foundational nutrition & recovery habit blueprint',
    ],
    ctaLabel: 'Claim Quarterly Plan',
  },
  {
    id: 'annual',
    name: 'Annual Elite / Personal Coaching',
    duration: '12 Months / 1-on-1',
    tagline: 'Long-term mastery with priority trainer oversight and personalized programming.',
    features: [
      'Year-round studio access with priority floor coach support',
      'Periodized strength & hypertrophy roadmap tailored to your goals',
      'Nutrition, supplementation & recovery optimization',
      'Optional dedicated 1-on-1 Personal Training session blocks',
    ],
    ctaLabel: 'Book Coaching Consultation',
  },
];

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
