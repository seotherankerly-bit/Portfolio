export const WHATSAPP_NUMBER = '971556016418';
export const WHATSAPP_DISPLAY = '+971 55 601 6418';
export const DEFAULT_WHATSAPP_MESSAGE = 'Hi Minsha, I want a free website audit';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/minshahoor.seo/',
    ariaLabel: 'Follow Minsha Hoor on Facebook',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/minsha-hoor-091765458/',
    ariaLabel: 'Connect with Minsha Hoor on LinkedIn',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/minshahoor.seo/',
    ariaLabel: 'Follow Minsha Hoor on Instagram',
  },
] as const;

export const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Results', href: '#projects' },
  { label: 'Industries', href: '#industries' },
  { label: 'About', href: '#about' },
  { label: 'FAQ', href: '#faq' },
] as const;

export const INDUSTRIES = [
  {
    id: 'contractors',
    name: 'Contractors',
    detail: 'General builders, remodelers and home improvement teams.',
    icon: 'hammer',
  },
  {
    id: 'roofers',
    name: 'Roofers',
    detail: 'Roof repair, leak checks and full replacement services.',
    icon: 'home',
  },
  {
    id: 'plumbers',
    name: 'Plumbers',
    detail: 'Emergency leaks, drains, boilers and pipe repairs.',
    icon: 'droplets',
  },
  {
    id: 'electricians',
    name: 'Electricians',
    detail: 'Wiring, lighting, panel upgrades and safety checks.',
    icon: 'zap',
  },
  {
    id: 'hvac',
    name: 'HVAC',
    detail: 'Air conditioning, heating repair and regular maintenance.',
    icon: 'wind',
  },
  {
    id: 'cleaners',
    name: 'Cleaners',
    detail: 'Home, office, move-out and deep cleaning businesses.',
    icon: 'sparkles',
  },
  {
    id: 'landscapers',
    name: 'Landscapers',
    detail: 'Lawn care, garden design, patios and outdoor upkeep.',
    icon: 'trees',
  },
] as const;

export const AUDIT_INCLUDES = [
  {
    id: 'health',
    title: 'Website health check',
    description:
      'Spot slow pages, mobile layout issues, broken links and basic technical errors that hold your site back.',
  },
  {
    id: 'keywords',
    title: 'Keyword opportunities',
    description:
      'See the local search terms homeowners actually type when they are ready to book your service.',
  },
  {
    id: 'gbp',
    title: 'Google Business Profile review',
    description:
      'Check your categories, service areas, photos and profile completeness for Google Maps visibility.',
  },
  {
    id: 'fixes',
    title: '3 priority fixes',
    description:
      'Leave with the three most practical improvements to tackle first—sent straight to you on WhatsApp.',
  },
] as const;

export const WHY_WORK_WITH_ME = [
  {
    id: 'direct',
    title: 'Direct communication',
    description:
      'You speak directly with me on WhatsApp—never passed around account managers or slow ticket queues.',
  },
  {
    id: 'reports',
    title: 'Clear reports',
    description:
      'Honest monthly updates showing what was improved, what is moving and what happens next.',
  },
  {
    id: 'english',
    title: 'Plain English',
    description:
      'Every recommendation is explained simply so you always understand what you are paying for.',
  },
  {
    id: 'no-guarantees',
    title: 'No ranking guarantees',
    description:
      'Nobody controls Google or AI search algorithms. I focus on steady, honest work built to earn long-term trust.',
  },
] as const;

export const PROBLEMS = [
  {
    id: 'maps',
    title: 'Not showing on Google Maps',
    description:
      'People nearby search for your service, but competing companies appear in the map pack while your business stays hidden.',
  },
  {
    id: 'calls',
    title: 'Website gets visitors but no calls',
    description:
      'Your site looks busy or unclear on phones, so local homeowners leave before calling or messaging you.',
  },
  {
    id: 'ai',
    title: "Competitors appear in AI answers, you don't",
    description:
      'When customers ask Google AI or ChatGPT who to hire in their area, your business is left out of the answer.',
  },
] as const;

export interface ServiceItem {
  id: string;
  title: string;
  benefit: string;
  icon:
    | 'mapPin'
    | 'fileText'
    | 'link2'
    | 'wrench'
    | 'search'
    | 'clipboardCheck'
    | 'messageSquareText'
    | 'sparkles';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'local-seo',
    title: 'Local SEO & Google Business Profile',
    benefit: 'Help nearby customers find your profile, read your services and call directly from Google Maps.',
    icon: 'mapPin',
  },
  {
    id: 'on-page-seo',
    title: 'On-Page SEO',
    benefit: 'Make every service page clear for both local buyers and search engines with focused headings and copy.',
    icon: 'fileText',
  },
  {
    id: 'off-page-seo',
    title: 'Off-Page SEO',
    benefit: 'Build steady local trust with clean business listings, citations and relevant mentions across the web.',
    icon: 'link2',
  },
  {
    id: 'technical-seo',
    title: 'Technical SEO',
    benefit: 'Fix speed, mobile, indexing and crawl issues that quietly hold your website back on Google.',
    icon: 'wrench',
  },
  {
    id: 'keyword-research',
    title: 'Keyword Research',
    benefit: 'Target the real local searches homeowners type when they are ready to book a job.',
    icon: 'search',
  },
  {
    id: 'website-audit',
    title: 'Website Audit',
    benefit: 'Get a plain-English checklist of what is stopping your site from bringing in calls and enquiries.',
    icon: 'clipboardCheck',
  },
  {
    id: 'aeo',
    title: 'AEO (Answer Engine Optimization)',
    benefit: 'Structure your pages so Google and voice assistants can pull clear, helpful answers from your site.',
    icon: 'messageSquareText',
  },
  {
    id: 'geo',
    title: 'GEO (Generative Engine Optimization)',
    benefit: 'Prepare your brand and content to be understood and cited by AI search tools and AI Overviews.',
    icon: 'sparkles',
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Free Audit',
    description:
      'I review your website, Google Business Profile and search visibility, then share honest findings on WhatsApp.',
  },
  {
    step: '02',
    title: 'Strategy',
    description:
      'We pick the most important local pages, search terms and quick fixes based on your trade, area and budget.',
  },
  {
    step: '03',
    title: 'Optimization',
    description:
      'I improve your on-page SEO, local signals, technical health and AEO/GEO structure step by step.',
  },
  {
    step: '04',
    title: 'Monthly Report',
    description:
      'You get a clear, jargon-free update showing what changed, what is growing and what we work on next.',
  },
] as const;

export const FAQS = [
  {
    id: 'faq-time',
    question: 'How long does SEO take?',
    answer:
      'SEO is steady, long-term work rather than an instant switch. Many local sites begin seeing early movement in search impressions and profile activity within 1 to 3 months, while stronger visibility and consistent enquiries usually build over 4 to 6 months. Timelines always depend on your local competition, website history and how consistently improvements are made—nobody honest can guarantee rankings.',
  },
  {
    id: 'faq-aeo-geo',
    question: 'What are AEO and GEO?',
    answer:
      'AEO (Answer Engine Optimization) organizes your pages and FAQs so Google and voice search can easily show direct answers from your business. GEO (Generative Engine Optimization) helps AI tools like Google AI Overviews, ChatGPT and Perplexity understand what you do, where you serve and when to mention your website in recommendations.',
  },
  {
    id: 'faq-budget',
    question: 'Do you work with small budgets?',
    answer:
      'Yes. I built these services specifically for small, owner-run local businesses like roofers, plumbers, electricians, cleaners and contractors. After your free audit, we focus first on the practical improvements that matter most for your current budget.',
  },
  {
    id: 'faq-audit',
    question: 'What is in the free audit?',
    answer:
      'You receive a straightforward review of your website layout on mobile, Google Business Profile visibility, key technical errors, local keyword gaps and how clearly your site answers customer questions. I send the summary directly to you on WhatsApp with zero obligation.',
  },
] as const;

export const BUSINESS_TYPE_OPTIONS = [
  'Roofer',
  'Plumber',
  'Electrician',
  'Contractor / Builder',
  'Cleaning Service',
  'HVAC / AC Repair',
  'Landscaper',
  'Other Local Business',
] as const;
