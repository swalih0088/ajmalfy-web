import type { CourseItem, LibraryItem } from '../types';

export const SEED_LIBRARY_ITEMS: LibraryItem[] = [
  {
    id: 'seed-lib-1',
    title: 'AI Automation Starter Kit (Malayalam Guide)',
    slug: 'ai-automation-starter-kit',
    description:
      'Step-by-step smart workflows to automate daily content creation, lead capture, and repetitive tasks using free AI tools.',
    content: `## Why Smart Workflows Matter\n\nManual work slows down creators and solo builders. With the right AI workflow, you can turn a single idea into reels, captions, and automated responses.\n\n### What is inside this kit\n- **Content Pipeline:** Idea -> Script -> Visuals -> Scheduling\n- **Prompt Templates:** Ready-to-copy prompts tuned for clarity and Malayalam + English workflows\n- **Free Tool Stack:** Zero-cost tools you can start using today\n\n### Quick Start Steps\n1. Pick one repetitive task you do every day.\n2. Map the input and expected output.\n3. Connect an AI prompt template with a trigger.`,
    category: 'Smart Workflows',
    tags: ['Automation', 'Malayalam', 'Workflows', 'Free'],
    resource_url: 'https://instagram.com/ajmalfy_',
    published: true,
    featured: true,
    views_count: 342,
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'seed-lib-2',
    title: 'Viral Tech Reel Prompt Pack',
    slug: 'viral-tech-reel-prompt-pack',
    description:
      'High-retention hook formulas and AI script prompts designed for Malayalam tech & AI creators.',
    content: `## High-Retention Hook Prompts\n\nUse these prompts to generate scroll-stopping 3-second hooks for Instagram Reels and YouTube Shorts.\n\n### Prompt 1 — Problem + Curiosity\n> "Write 5 short Malayalam-English hooks about [AI Tool] that start with a surprising mistake beginners make. Keep each under 10 words."\n\n### Prompt 2 — Fast Breakdown\n> "Explain [Tech Topic] in 4 punchy beats suitable for a 45-second reel with on-screen text cues."`,
    category: 'Prompts',
    tags: ['Reels', 'Prompts', 'Creator', 'Hooks'],
    resource_url: 'https://instagram.com/ajmalfy_',
    published: true,
    featured: true,
    views_count: 289,
    created_at: '2026-12-02T10:00:00Z',
  },
  {
    id: 'seed-lib-3',
    title: 'Top 15 Free AI Tools for Students & Builders',
    slug: 'top-15-free-ai-tools',
    description:
      'Curated directory of the best free AI tools for coding, design, research, video editing, and productivity.',
    content: `## Curated Free AI Stack\n\nEvery tool listed here has a genuinely useful free tier so you can learn faster and build smarter.\n\n- **Coding & Debugging:** Modern AI code editors and terminal assistants\n- **Design & Thumbnails:** Fast visual generation and background removal\n- **Research & Notes:** Document Q&A and structured summaries\n- **Video & Audio:** Clean voiceovers and auto-captions`,
    category: 'AI Tools',
    tags: ['AI Tools', 'Free', 'Productivity', 'Students'],
    resource_url: 'https://instagram.com/ajmalfy_',
    published: true,
    featured: false,
    views_count: 518,
    created_at: '2026-12-03T10:00:00Z',
  },
  {
    id: 'seed-lib-4',
    title: 'Cyber Hygiene & Account Security Checklist',
    slug: 'cyber-hygiene-security-checklist',
    description:
      'Practical security checklist to protect your Instagram, Gmail, and cloud accounts from phishing and breaches.',
    content: `## Essential Security Habits\n\n1. Enable App-based 2FA (avoid SMS when possible).\n2. Use a password manager with unique passwords per site.\n3. Audit connected third-party apps every month.\n4. Never click unverified login links from DMs.`,
    category: 'Tech Guides',
    tags: ['Security', 'Checklist', 'Tech Guide'],
    resource_url: null,
    published: true,
    featured: false,
    views_count: 194,
    created_at: '2026-12-04T10:00:00Z',
  },
];

export const SEED_COURSES: CourseItem[] = [
  {
    id: 'seed-course-1',
    title: 'AI & Smart Workflows Mastery (Malayalam)',
    slug: 'ai-smart-workflows-mastery',
    description:
      'Master practical AI tools, prompt engineering, and real-world automation workflows in Malayalam. Built for students, creators, and freelancers.',
    price: 999,
    original_price: 2499,
    badge: 'POPULAR',
    duration: '4 Weeks • Live + Recorded',
    level: 'Beginner to Pro',
    modules: [
      'Module 1: AI Foundations & Prompt Engineering',
      'Module 2: Smart Daily & Business Workflows',
      'Module 3: Content Creation & Reel Automation',
      'Module 4: Building & Monetizing AI Micro-Projects',
    ],
    published: true,
    created_at: '2026-12-01T10:00:00Z',
  },
  {
    id: 'seed-course-2',
    title: 'Future Tech & Creator Launchpad',
    slug: 'future-tech-creator-launchpad',
    description:
      'Learn how to decode complex tech topics, build a personal brand, and launch digital products with AI-powered systems.',
    price: 799,
    original_price: 1999,
    badge: 'NEW',
    duration: '3 Weeks • Practical Cohort',
    level: 'All Levels',
    modules: [
      'Module 1: Decoding Tech Trends & Scripting',
      'Module 2: Visual Storytelling & Editing Stack',
      'Module 3: Growth Systems & Digital Product Setup',
    ],
    published: true,
    created_at: '2026-12-02T10:00:00Z',
  },
];
