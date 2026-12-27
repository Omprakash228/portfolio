import type { ImageMetadata } from 'astro';
import shortly from '../assets/projects/shortly.webp';
import brandcraft from '../assets/projects/brand-craft.webp';
import tumbleweed from '../assets/projects/tumbleweed.webp';
import signLanguage from '../assets/projects/sign_language_detector.webp';
import flappy from '../assets/projects/flappy.webp';

export const site = {
  name: 'Omprakash',
  fullName: 'Omprakash Narayanan Lakshmanan',
  role: 'Software engineer · 3D hobbyist',
  description:
    'Seven years of building web apps, most recently at Everest Engineering. On weekends I make 3D stuff in Blender.',
  email: 'omprakashnarayanan302@gmail.com',
  resume: '/resume.pdf',
  github: 'https://github.com/Omprakash228',
  linkedin: 'https://www.linkedin.com/in/omprakash-n/',
  // Shows the green "Open to opportunities" pill in the hero.
  openToWork: true,
};

export const nav = [
  { label: 'Projects', href: '/#projects' },
  { label: '3D', href: '/3d' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/#about' },
];

// Same groups as the About section on omprakash-l.dev.
export const stack = [
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'C#', 'Go', 'GraphQL'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'Express', '.NET Core', 'Gin'] },
  { group: 'Frontend', items: ['Angular', 'React', 'Next.js', 'NgRx', 'Three.js (R3F)', 'Tailwind CSS'] },
  { group: 'Cloud & DevOps', items: ['Azure', 'AWS', 'Docker', 'GitHub Actions'] },
  { group: 'Databases', items: ['PostgreSQL', 'MS SQL Server', 'Azure Cosmos DB', 'Redis', 'MongoDB'] },
  { group: 'Creative Tools', items: ['Blender', 'DaVinci Resolve', 'Inkscape'] },
];


export type Project = {
  title: string;
  description: string;
  tags: string[];
  image: ImageMetadata;
  visit?: string;
  code?: string;
  // Blog post about this project: its folder path under src/content/blog,
  // e.g. 'go/shortly-token-bucket'. The card shows "Read the write-up" once it's published.
  post?: string;
};

// Same projects as the Web Projects section on omprakash-l.dev.
export const projects: Project[] = [
  {
    title: 'Shortly',
    description: 'A high-performance URL shortener in Go, with a rate-limiting layer that stops abuse and keeps it available under heavy traffic.',
    tags: ['Go', 'Gin', 'Redis', 'PostgreSQL', 'Next.js'],
    image: shortly,
    visit: 'https://short-ly-delta.vercel.app/',
    code: 'https://github.com/Omprakash228/shortly-be',
  },
  {
    title: 'BrandCraft',
    description: 'A 3D customization tool for product branding. Upload decals and see them on 3D models in real time, with smooth turntable animations.',
    tags: ['React', 'Three.js', 'R3F'],
    image: brandcraft,
    visit: 'https://brand-craft.vercel.app/',
  },
  {
    title: 'Tumbleweed',
    description: 'A digital marketing platform for agriculture: schedule social campaigns, manage content calendars and share posts across retail networks.',
    tags: ['Next.js', 'NestJS', 'Supabase', 'Stripe'],
    image: tumbleweed,
    visit: 'https://app.tumbleweed.digital/',
  },
  {
    title: 'Sign Language Detector',
    description: 'Real-time translation of hand gestures captured on a webcam into text, using a custom-trained TensorFlow model.',
    tags: ['Python', 'TensorFlow', 'OpenCV'],
    image: signLanguage,
    code: 'https://github.com/Omprakash228/SignLanguageDetection',
  },
  {
    title: 'Flappy',
    description: 'A remake of Flappy Bird in p5.js, focused on physics, timing, collision detection and arcade-style polish.',
    tags: ['p5.js', 'Firebase'],
    image: flappy,
    visit: 'https://omprakash228.github.io/flappybird-clone/',
    code: 'https://github.com/Omprakash228/flappybird-clone',
  },
];

// Numbers from the résumé, shown on the mat under the hero.
export const highlights = [
  { value: '7 yrs', label: 'full-stack, healthcare and enterprise SaaS' },
  { value: '50s → 3s', label: 'dashboard load time at Medpace' },
  { value: '99.9%', label: 'telemetry persisted through failures' },
  { value: '10+', label: 'junior developers mentored' },
];

export type Job = {
  company: string;
  role: string;
  place: string;
  dates: string;
  // Wrap a phrase in **double stars** to make it bold.
  points: string[];
};

export const experience: Job[] = [
  {
    company: 'Everest Engineering',
    role: 'Senior Software Engineer',
    place: 'Bengaluru',
    dates: 'Mar 2026 – now',
    points: [
      'Built Dockit, digital receipts for an Australian retailer targeting **100K+ users**, so shoppers skip the paper slip.',
      'Shipped the **Shopify POS** integration and **Apple / Google Wallet** passes, with no personal data shared.',
      'Now on Equiem, building with GraphQL and React.',
    ],
  },
  {
    company: 'Medpace',
    role: 'Software Engineer II',
    place: 'Cincinnati, US',
    dates: 'Jul 2023 – Oct 2025',
    points: [
      "Cut a dashboard's load time from **50s to 3s** (**94% faster**) with backend refactoring and SQL tuning.",
      'Replaced emailed agreements with **CDA routing** on Adobe Sign and a questionnaire engine on Cosmos DB.',
      'Owned the Site Feasibility Azure setup in **Bicep**, from requirements to production.',
    ],
  },
  {
    company: 'Propel Technology Group',
    role: 'Senior Software Developer',
    place: 'Chennai',
    dates: 'Jul 2020 – Dec 2021',
    points: [
      'Built .NET microservices ingesting network telemetry for PCTEL with **99.9% data persistence**.',
      'Split writes from reads with CQRS to keep dashboards **under a second**.',
    ],
  },
  {
    company: 'Orion Innovation',
    role: 'Software Developer',
    place: 'Chennai',
    dates: 'Jun 2017 – May 2020',
    points: [
      "Built a document-routing engine for Deloitte's international travel compliance.",
      'Mentored **10+ junior developers** through their first year.',
    ],
  },
];
