// Demo content — replaced by Google Sheets data in production

export const siteData = {
  name: 'Abdullah Al Mahmud',
  title: 'B2B Sales Expert & Revenue Growth Strategist',
  tagline: 'I help SaaS companies and agencies close more deals, build elite sales teams, and scale revenue predictably.',
  email: 'abdullahalmahmud0002@gmail.com',
  whatsapp: '+8801XXXXXXXXX',
  location: 'Bangladesh',
  calendly: 'https://calendly.com/your-link',
  availability: 'open' as const,
  availabilityMessage: 'Open to new projects',
}

export const stats = [
  { prefix: '$', number: '10', suffix: 'M+', label: 'Revenue Generated' },
  { prefix: '', number: '200', suffix: '+', label: 'Clients Served' },
  { prefix: '', number: '95', suffix: '%', label: 'Client Retention' },
  { prefix: '', number: '5', suffix: '+', label: 'Years Experience' },
]

export const services = [
  {
    id: '1',
    icon: '🎯',
    title: 'B2B Sales Strategy',
    short: 'End-to-end sales systems that convert prospects into long-term clients.',
    deliverables: ['Sales process audit', 'ICP & persona definition', 'Pipeline architecture', 'Closing scripts'],
  },
  {
    id: '2',
    icon: '👥',
    title: 'Sales Team Building',
    short: 'Hire, train, and lead high-performing sales teams from the ground up.',
    deliverables: ['Hiring frameworks', 'Onboarding playbooks', 'KPI dashboards', 'Weekly coaching'],
  },
  {
    id: '3',
    icon: '📧',
    title: 'Cold Outreach & Lead Gen',
    short: 'Precision cold email and LinkedIn sequences that land meetings — not spam folders.',
    deliverables: ['Prospect list building', 'Multi-step sequences', 'A/B testing', 'Reply management'],
  },
  {
    id: '4',
    icon: '📊',
    title: 'Revenue Operations',
    short: 'CRM setup, reporting, and forecasting so leadership always knows what\'s coming.',
    deliverables: ['CRM implementation', 'Sales reporting', 'Forecasting models', 'Process automation'],
  },
]

export const caseStudies = [
  {
    id: '1',
    slug: 'saas-pipeline-rebuild',
    title: 'Rebuilt a SaaS Pipeline from Zero to $1.2M ARR',
    client: 'TechFlow CRM',
    industry: 'SaaS',
    cover: null,
    metrics: [
      { prefix: '$', value: '1.2', suffix: 'M', label: 'ARR in 8 months' },
      { prefix: '', value: '340', suffix: '%', label: 'Pipeline Growth' },
      { prefix: '', value: '28', suffix: '%', label: 'Close Rate' },
    ],
    summary: 'Diagnosed a broken outbound motion, rebuilt the ICP, and installed a repeatable pipeline engine.',
    tags: ['SaaS', 'Outbound', 'Pipeline'],
    featured: true,
  },
  {
    id: '2',
    slug: 'agency-sales-team',
    title: 'Scaled a Digital Agency Sales Team from 2 to 11 Reps',
    client: 'GrowthLab Agency',
    industry: 'Agency',
    cover: null,
    metrics: [
      { prefix: '', value: '450', suffix: '%', label: 'Revenue Growth' },
      { prefix: '', value: '11', suffix: '', label: 'Sales Reps Hired' },
      { prefix: '$', value: '2.8', suffix: 'M', label: 'New Revenue' },
    ],
    summary: 'Built hiring criteria, onboarding playbooks, and a culture of accountability that scaled rapidly.',
    tags: ['Agency', 'Team Building', 'Leadership'],
    featured: true,
  },
  {
    id: '3',
    slug: 'cold-email-campaign',
    title: 'Cold Email Campaign — 38% Reply Rate for E-commerce Brand',
    client: 'CommerceEdge',
    industry: 'E-commerce',
    cover: null,
    metrics: [
      { prefix: '', value: '38', suffix: '%', label: 'Reply Rate' },
      { prefix: '', value: '210', suffix: '+', label: 'Meetings Booked' },
      { prefix: '$', value: '600', suffix: 'K', label: 'Pipeline Created' },
    ],
    summary: 'Hyper-personalized sequences based on trigger events crushed industry benchmarks.',
    tags: ['Cold Email', 'Lead Gen', 'E-commerce'],
    featured: true,
  },
]

export const testimonials = [
  {
    id: '1',
    name: 'James Carter',
    role: 'CEO',
    company: 'TechFlow CRM',
    photo: null,
    quote: 'Abdullah didn\'t just consult — he built our entire sales engine. We went from 3 demos a week to 18 in under 60 days. The ROI has been insane.',
    rating: 5,
    source: 'Direct',
  },
  {
    id: '2',
    name: 'Sara Mitchell',
    role: 'Head of Growth',
    company: 'GrowthLab Agency',
    photo: null,
    quote: 'The sales playbook Abdullah created is still the backbone of our team two years later. He\'s the best sales hire we never officially made.',
    rating: 5,
    source: 'LinkedIn',
  },
  {
    id: '3',
    name: 'Ravi Patel',
    role: 'Founder',
    company: 'CommerceEdge',
    photo: null,
    quote: 'Hired him for cold outreach expecting 10-15% open rates. He delivered 38% reply rates. I have no idea how — but I\'m not asking questions.',
    rating: 5,
    source: 'Fiverr',
  },
  {
    id: '4',
    name: 'Laura Chen',
    role: 'VP Sales',
    company: 'NovaSaaS',
    photo: null,
    quote: 'Our close rate went from 14% to 31% after Abdullah restructured our discovery call framework. Worth every dollar.',
    rating: 5,
    source: 'Upwork',
  },
]

export const experience = [
  {
    id: '1',
    role: 'Independent B2B Sales Consultant',
    company: 'Self-employed (Fiverr / Upwork)',
    startDate: '2021',
    endDate: null,
    current: true,
    description: 'Providing end-to-end B2B sales consulting to SaaS, agency, and e-commerce clients globally.',
    achievements: ['$10M+ revenue generated for clients', '200+ clients across 30+ countries', 'Top Rated Seller on Fiverr'],
    skills: ['B2B Sales', 'Cold Outreach', 'CRM', 'Sales Training'],
  },
  {
    id: '2',
    role: 'Sales Team Lead',
    company: 'DataSpark Solutions',
    startDate: '2019',
    endDate: '2021',
    current: false,
    description: 'Led a 7-person outbound sales team targeting mid-market SaaS buyers.',
    achievements: ['Grew team revenue 280% YoY', 'Reduced sales cycle from 45 to 22 days', 'Built SDR training program from scratch'],
    skills: ['Team Leadership', 'Outbound Sales', 'Coaching'],
  },
  {
    id: '3',
    role: 'Business Development Representative',
    company: 'CloudStack Inc.',
    startDate: '2017',
    endDate: '2019',
    current: false,
    description: 'Prospected and qualified enterprise accounts for a B2B cloud infrastructure company.',
    achievements: ['Top BDR Q3 2018 and Q1 2019', '130% quota attainment average', 'Opened 3 new verticals'],
    skills: ['Prospecting', 'Cold Calling', 'Salesforce'],
  },
]

export const skills = [
  { category: 'Sales', items: ['B2B Sales Strategy', 'Cold Email Outreach', 'LinkedIn Prospecting', 'Closing Techniques', 'Discovery Calls', 'Objection Handling'] },
  { category: 'Leadership', items: ['Sales Team Management', 'Coaching & Mentoring', 'Hiring & Onboarding', 'Performance Reviews', 'KPI Setting'] },
  { category: 'Tools', items: ['Salesforce CRM', 'HubSpot', 'Apollo.io', 'Instantly', 'Lemlist', 'LinkedIn Sales Navigator'] },
]

export const blogPosts = [
  {
    id: '1',
    slug: 'cold-email-framework-2024',
    title: 'The Cold Email Framework That Gets 35%+ Reply Rates',
    excerpt: 'Most cold emails fail because they\'re about you, not your prospect. Here\'s the exact framework I use for consistent 35%+ reply rates.',
    category: 'Cold Outreach',
    publishedAt: '2024-10-15',
    readingTime: 8,
  },
  {
    id: '2',
    slug: 'discovery-call-questions',
    title: '17 Discovery Call Questions That Reveal Budget and Intent',
    excerpt: 'Great discovery isn\'t about pitching — it\'s about diagnosis. These 17 questions uncover pain, urgency, and budget every time.',
    category: 'Sales Strategy',
    publishedAt: '2024-09-28',
    readingTime: 6,
  },
  {
    id: '3',
    slug: 'building-a-sales-team',
    title: 'How to Build a Sales Team from Scratch (Without Expensive Mistakes)',
    excerpt: 'I\'ve helped 40+ founders build their first sales team. Here\'s what the best ones do differently — and the traps I\'ve watched others fall into.',
    category: 'Leadership',
    publishedAt: '2024-09-10',
    readingTime: 12,
  },
]
