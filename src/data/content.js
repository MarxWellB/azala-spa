// ─── navigation ───────────────────────────────────────────────
export const navLinks = [
  { label: 'Method',     href: '#method' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'Team',       href: '#team' },
  { label: 'Results',    href: '#testimonials' },
]

// ─── scrolling ticker ─────────────────────────────────────────
export const tickerItems = [
  'Injectables',
  'Skin Rejuvenation',
  'Body Contouring',
  'PRP Therapy',
  'Laser Treatments',
  'Micro-Needling',
  'HydraFacial',
  'Chemical Peels',
]

// ─── method steps ─────────────────────────────────────────────
export const steps = [
  {
    num: '01',
    title: 'Deep Analysis',
    body: 'We start by listening. A thorough skin assessment and conversation about your goals shapes everything that follows.',
  },
  {
    num: '02',
    title: 'Bespoke Protocol',
    body: 'No two clients receive the same plan. Treatments are layered and sequenced to work synergistically.',
  },
  {
    num: '03',
    title: 'Artisan Execution',
    body: "Each procedure is carried out with surgical precision — where medical expertise meets an artist's eye.",
  },
  {
    num: '04',
    title: 'Ongoing Journey',
    body: 'We track progress, refine the approach, and evolve your plan as your skin does.',
  },
]

// ─── treatments grid ──────────────────────────────────────────
export const treatments = [
  {
    id: 'face',
    tag: 'Signature Category',
    title: 'For the Face',
    sub: 'HydraFacials · Morpheus8 · Lasers · PRP · Thread Lifts',
    bg: 'linear-gradient(150deg, #3A2E24 0%, #28201A 40%, #160F0A 100%)',
    flare: 'rgba(201,169,110,.25)',
    span: 'row',
  },
  {
    id: 'body',
    tag: 'Body',
    title: 'For the Body',
    sub: 'EmSculpt · Cellulite · Glute Enhancement',
    bg: 'linear-gradient(150deg, #1E2B1E 0%, #172318 40%, #0C1409 100%)',
    flare: 'rgba(120,180,120,.18)',
  },
  {
    id: 'injectables',
    tag: 'Injectables',
    title: 'Injectables',
    sub: 'Botox · Fillers · Kybella · Lip Enhancement',
    bg: 'linear-gradient(150deg, #252530 0%, #1A1A28 40%, #0E0E18 100%)',
    flare: 'rgba(180,140,220,.2)',
  },
  {
    id: 'concerns',
    tag: 'By Concern',
    title: 'Your Needs',
    sub: 'Acne · Hyperpigmentation · Anti-Aging · Brightening',
    bg: 'linear-gradient(150deg, #2A2010 0%, #1E1808 40%, #100C02 100%)',
    flare: 'rgba(220,180,100,.2)',
    span: 'col',
  },
]

// ─── quiz steps ───────────────────────────────────────────────
export const quizSteps = [
  {
    id: 1,
    question: 'What is your main skin concern?',
    options: [
      { icon: '✦', label: 'Aging & Wrinkles' },
      { icon: '◈', label: 'Acne & Texture' },
      { icon: '◎', label: 'Tone & Brightening' },
    ],
  },
  {
    id: 2,
    question: 'Which area are you focusing on?',
    options: [
      { icon: '○', label: 'Face' },
      { icon: '◇', label: 'Body' },
      { icon: '◻', label: 'Both' },
    ],
  },
  {
    id: 3,
    question: 'Your comfort with recovery time?',
    options: [
      { icon: '◐', label: 'Zero — back same day' },
      { icon: '◑', label: 'Minimal 1–3 days' },
      { icon: '●', label: 'Open to 1+ week' },
    ],
  },
]

// ─── team ─────────────────────────────────────────────────────
export const team = [
  {
    id: 1,
    role: 'CEO & Founder',
    name: 'Sophia Veil',
    title: 'PA-C · Master Injector · 12+ Years',
    bg: 'linear-gradient(160deg, #3A2E24, #221A14, #110C08)',
  },
  {
    id: 2,
    role: 'Aesthetic Medicine',
    name: 'Ariana Cole',
    title: 'Certified Physician Assistant',
    bg: 'linear-gradient(160deg, #2A2820, #1E1C18, #120E0A)',
  },
  {
    id: 3,
    role: 'Aesthetic Medicine',
    name: 'Nadia Shen',
    title: 'ARNP · 10+ Years Experience',
    bg: 'linear-gradient(160deg, #24282E, #1A1E24, #0E1014)',
  },
]

// ─── testimonials ─────────────────────────────────────────────
export const testimonials = [
  {
    id: 1,
    quote:
      '"This is one of the few places I would recommend with my eyes closed. Sophia\'s eye, her precision, her attention to detail — her work truly is art. Her entire team reflects that same standard."',
    author: '— C.R.',
    context: "Sophia's Client · 7+ Years",
    variant: 'dark',
  },
  {
    id: 2,
    quote:
      '"Absolute perfection! I have been Sophia\'s client for almost 10 years and the results of her artistry always amaze me. I seem to grow younger every year!"',
    author: '— B.S.',
    context: 'Long-term Client',
    variant: 'light',
  },
  {
    id: 3,
    quote:
      '"Nadia is so knowledgeable and gentle. She takes her time to make sure everything looks natural and perfectly balanced — I leave feeling like myself, but better."',
    author: '— K.N.',
    context: 'Botox Treatment',
    variant: 'cream',
  },
]

// ─── booking perks ────────────────────────────────────────────
export const perks = [
  'Complimentary 45-minute consultation',
  'Personalized treatment roadmap',
  'No obligation — education first',
  'Flexible scheduling Mon–Sat',
]

// ─── footer columns ───────────────────────────────────────────
export const footerCols = [
  {
    heading: 'Treatments',
    links: ['For the Face', 'Injectables', 'For the Body', 'By Concern', 'All Procedures'],
  },
  {
    heading: 'About',
    links: ['The SOVA Method', 'Our Team', 'Testimonials', 'Gallery', 'Memberships'],
  },
  {
    heading: 'Resources',
    links: ['Pricing', 'Pre & Post Care', 'Payment Options', 'Virtual Consult', 'Contact Us'],
  },
]
