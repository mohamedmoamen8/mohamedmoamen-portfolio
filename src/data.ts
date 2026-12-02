// All site content lives here so copy changes never require touching components.

export const profile = {
  name: 'Mohamed Moamen',
  role: 'Junior Backend Developer',
  location: 'Cairo, Egypt',
  email: 'mohamedmoamen272@gmail.com',
  phone: '+20 105 576 3843',
  phoneHref: 'tel:+201055763843',
  github: 'https://github.com/mohamedmoamen8',
  linkedin: 'https://linkedin.com/in/mohamed-moamen-565b15356',
  cv: '/Mohamed_Moamen_CV.pdf',
  avatar: '/avatar.webp',
  headline: "Mohamed Moamen builds backends that don't wake you up at 3am.",
  intro:
    'Computer Science graduate focused on Node.js, NestJS, and TypeScript — REST APIs, auth systems, and databases that hold their shape under load. Currently looking for internships and entry-level backend roles.',
} as const;

// Nav order MUST match the on-page section order.
export const navLinks = [
  { id: 'about', label: 'about' },
  { id: 'experience', label: 'experience' },
  { id: 'skills', label: 'skills' },
  { id: 'projects', label: 'projects' },
  { id: 'shell', label: 'shell' },
  { id: 'jokes', label: 'git log' },
  { id: 'contact', label: 'contact' },
] as const;

export const aboutParagraphs = [
  "I graduated from Ahram Canadian University, but most of what I actually know came from breaking my own APIs at 2am and figuring out why the token wouldn't refresh.",
  'My focus is backend systems — authentication that doesn’t leak, schemas that catch bad input before the database has to, and background jobs that run quietly instead of paging someone at midnight.',
  'Strong Arabic communication, professional working English, and an unreasonable comfort with reading error stack traces for fun.',
];

export const quickFacts = [
  { k: 'Based in', v: 'Cairo, Egypt' },
  { k: 'Role', v: 'Junior Backend Developer' },
  { k: 'Education', v: 'B.Sc. Computer Science, 2022–2026' },
  { k: 'Diplomas', v: 'Route Academy · ITI' },
  { k: 'Languages', v: 'Arabic (native), English' },
  { k: 'Status', v: 'Open to work', status: true },
];

export interface TimelineItem {
  role: string;
  org: string;
  when: string;
  body: string;
}

export const timeline: TimelineItem[] = [
  {
    role: 'Backend Development Diploma',
    org: 'Route Academy · Node.js, 6 months',
    when: '2025',
    body: 'Six-month intensive on Node.js backend fundamentals: REST API design, authentication flows, database modeling, and the parts of Express that tutorials skip over.',
  },
  {
    role: 'Full Stack Web Development Diploma',
    org: 'Information Technology Institute (ITI) · Python, 120 hrs',
    when: '2024',
    body: '120-hour program covering Python-based full stack development, including Flask/Django fundamentals and the front-to-back handoff that most backend-only courses ignore.',
  },
  {
    role: 'B.Sc. in Computer Science',
    org: 'Ahram Canadian University',
    when: '2022 — 2026',
    body: 'Graduated with a Good grade. Final year centered on BizFlow, a full-stack graduation project — see the projects section below for the part where Google Gemini got involved.',
  },
];

export interface SkillGroup {
  title: string;
  skills: { name: string; joke?: string }[];
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'backend',
    skills: [
      { name: 'Node.js', joke: 'it just works (usually)' },
      { name: 'NestJS', joke: 'opinionated and proud of it' },
      { name: 'Express.js', joke: "Express.js's chattier cousin" },
      { name: 'TypeScript', joke: "any's worst enemy" },
      { name: 'JavaScript' },
      { name: 'REST APIs' },
      { name: 'GraphQL', joke: 'one query, seventeen resolvers' },
      { name: 'MVC / Modular Architecture' },
    ],
  },
  {
    title: 'data',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'SQLite' },
      { name: 'MongoDB', joke: 'schema? what schema?' },
      { name: 'TypeORM' },
    ],
  },
  {
    title: 'auth & security',
    skills: [
      { name: 'JWT' },
      { name: 'Refresh-Token Rotation' },
      { name: 'bcrypt', joke: 'salted, never shaken' },
      { name: 'Zod Validation' },
      { name: 'Secure Sessions' },
    ],
  },
  {
    title: 'tooling & other',
    skills: [
      { name: 'Git / GitHub' },
      { name: 'Postman' },
      { name: 'Docker', joke: 'works on my container' },
      { name: 'CI/CD Concepts' },
      { name: 'Python' },
      { name: 'Flask' },
      { name: 'Django' },
      { name: 'Socket.IO', joke: 'rooms full of silent typing' },
    ],
  },
];

export interface Project {
  name: string;
  year: string;
  description: string;
  stack: string[];
  code?: string;
  live?: string;
}

export const projects: Project[] = [
  {
    name: 'Gym Management System',
    year: '2026',
    description:
      'A modular business platform covering member management, barcode check-ins, staff attendance, subscription billing, and revenue analytics. Built with NestJS using feature modules for auth, members, and billing.',
    stack: ['NestJS', 'TypeORM', 'JWT', 'WhatsApp API', 'PostgreSQL (planned)'],
    code: 'https://github.com/mohamedmoamen8/gym_system.git',
  },
  {
    name: 'BizFlow',
    year: '2026 · Graduation Project',
    description:
      'An AI-powered business planning platform. Node.js/Express backend integrating Google Gemini and Google Places/Maps APIs, with Zod validation and secure auth serving a React/TypeScript frontend.',
    stack: ['Node.js', 'Express', 'Gemini API', 'Google Maps API', 'React', 'Zod'],
    code: 'https://github.com/mohamedmoamen8/Biz-flow.git',
    live: 'https://biz-flow-ashen.vercel.app/',
  },
  {
    name: 'Real-Time Microphone Noise Cancellation',
    year: '2026 · Chrome Extension',
    description:
      'A Manifest V3 Chrome Extension that performs real-time microphone noise cancellation using the AudioWorklet API and a WebAssembly-compiled RNNoise model. Working directly with low-level browser audio APIs.',
    stack: ['Manifest V3', 'AudioWorklet API', 'WebAssembly', 'RNNoise'],
    code: 'https://github.com/mohamedmoamen8/mic-noise-canceller.git',
  },
  {
    name: 'Social Media App Backend',
    year: '2025',
    description:
      'A modern, full-featured social media application built with TypeScript, featuring GraphQL API, real-time Socket.IO updates, and secure S3 image uploads.',
    stack: ['Node.js', 'GraphQL', 'Redis', 'Socket.IO', 'JWT'],
    code: 'https://github.com/mohamedmoamen8/Social-Media-APP.git',
  },
];

// Fake terminal commands for the interactive shell section.
export const shellHelp =
  'commands: help, about, skills, projects, contact, joke, coffee, clear, sudo hire-me';

export const commitMessages = [
  "fix: it works now, don't ask why",
  "chore: renamed 'temp_fix_final' to 'temp_fix_final_v2'",
  'feat: added error handling (catches everything, blames nothing)',
  'fix: off-by-one error that was actually off by seventeen',
  'docs: added a comment explaining the hack, not removing it',
  'refactor: deleted 400 lines, added 380, called it progress',
  'fix: works on my machine — deploying my machine',
  'feat: migrated from callbacks to async/await, sanity partially restored',
  'fix: turns out the token expired, not the universe',
  'chore: updated dependencies, prayed silently',
  'revert: "fix: it works now" — it did not, in fact, work',
  'style: 47 files changed, 0 logic, maximum confidence',
];

// Small rotating lines for the hero terminal.
export const heroTerminalLines = [
  'whoami',
  'cat status.txt → open to work',
  'node server.js  # listening on :4000',
];