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

export const experience = [
  { role: 'Senior Software Engineer', company: 'Everest Engineering', years: '2026 – now' },
  { role: 'Software Engineer II', company: 'Medpace', years: '2023 – 2025' },
  { role: 'Senior Software Developer', company: 'Propel Technology Group', years: '2020 – 2021' },
  { role: 'Software Developer', company: 'Orion Innovation', years: '2017 – 2020' },
];
