export const SITE_URL = 'https://lukelibby.com'

export const siteManifest = {
  name: 'Luke Libby',
  tagline: 'AI-Native Product Builder / Creative Technologist',
  summary:
    "I help teams move from friction to flow. I'm a designer, builder, and naturally curious person. I use AI coding agents to turn ideas into working software, whether that's solving a frustrating business problem or building something I wish existed. From the first sketch to the production release, I enjoy figuring out how all the pieces fit together.",
  positioning:
    'Creative technologist and product designer based in Tulsa, Oklahoma. More than twelve years at Pluralsight building learning products and production systems, now independent work across AI workflows, internal tools, and outdoor products.',
  contact: 'https://lukelibby.com/#contact',
  resumePdf: 'https://lukelibby.com/resume.pdf',
  linkedIn: 'https://www.linkedin.com/in/luke-libby1/',
  canonicalNote:
    'Canonical project URLs use /work/:slug. Legacy /stories/*, /case-studies/*, and /v2/* paths redirect to the current pages. Prefer OVRmaps (not GearTraxx) for the outdoor maps product.',
}

export const publicPages = [
  {
    path: '/',
    title: 'Home',
    description:
      "I help teams move from friction to flow. I'm a designer, builder, and naturally curious person. I use AI coding agents to turn ideas into working software, whether that's solving a frustrating business problem or building something I wish existed. From the first sketch to the production release, I enjoy figuring out how all the pieces fit together.",
    section: 'Site',
  },
  {
    path: '/work',
    title: 'My Work',
    description:
      'Full index of product work by Luke Libby. Selected case studies also appear on the homepage; each tile opens /work/:slug.',
    section: 'Site',
  },
  {
    path: '/work/ovrmaps',
    title: 'OVRmaps',
    description:
      'Founded outdoor maps product (formerly referenced as GearTraxx): maps, GPS recording, trail observations, and community sharing. Published mobile + web.',
    section: 'Work',
  },
  {
    path: '/work/wyldtracks',
    title: 'WyldTracks',
    description:
      'Independent wildlife field journal: photo-first capture, evidence-backed IDs, GBIF validation, and a personal observation record. Live at wyldtracks.com.',
    section: 'Work',
  },
  {
    path: '/work/play-it-pro',
    title: 'Play It Pro',
    description:
      'Independent music education platform for teachers, students, and tutorial authors: structured lessons, learning paths, and a curated tutorial library.',
    section: 'Work',
  },
  {
    path: '/work/presentation-toolset',
    title: 'Presentation Toolset',
    description:
      'PowerPoint standards add-in. Slide review time down ~28% and slide creation time down ~34% by catching presentation problems before video production.',
    section: 'Work',
  },
  {
    path: '/work/video-review',
    title: 'Video Review',
    description:
      'Internal AI-assisted video review workflow for findings, status, and standards checks in one place. Reviewers reported about 30% less time in review.',
    section: 'Work',
  },
  {
    path: '/work/presentation-generation',
    title: 'Presentation Generation',
    description:
      'Presentation review product: import a deck, check it against standards, and export actionable findings without treating the original file as the only source of truth.',
    section: 'Work',
  },
  {
    path: '/work/ai-quality-review',
    title: 'AI Quality Review',
    description:
      'What if we could understand the quality of a technical course without manually reviewing every minute of it? An agentic AI system built around semantic reasoning, instructional quality, and verifiable findings.',
    section: 'Work',
  },
  {
    path: '/work/ai-lab-production',
    title: 'AI-Assisted Lab Production',
    description:
      'How I helped compress hands-on lab production from weeks to days through a human-reviewed, multi-agent AI workflow—without handing publication decisions to the model.',
    section: 'Work',
  },
  {
    path: '/brand-systems/terrapin-outdoors',
    title: 'Terrapin Outdoors',
    description:
      'Map-first outdoor platform design system with foundations, map shells, and field-ready components (supports OVRmaps).',
    section: 'Brand & Interface Systems',
  },
  {
    path: '/brand-systems/replenish-health',
    title: 'Replenish Health',
    description:
      'Dark-mode design system for a health platform with brand pillars, tokens, and dashboard UI.',
    section: 'Brand & Interface Systems',
  },
]

export const staticAssets = [
  {
    path: '/resume.pdf',
    title: 'Resume PDF',
    description: 'Downloadable resume for Luke Libby.',
    section: 'Files',
  },
]

/** Routes that get the Vite SPA shell (no stale crawl HTML). */
export const spaShellRoutes = [
  '/discovery',
  '/auth',
  '/auth/reset-password',
  // Retired v1 archive HTML still linked /stories/* — keep /work on the SPA shell.
  '/work',
  '/work/ovrmaps',
  '/work/wyldtracks',
  '/work/play-it-pro',
  '/work/presentation-toolset',
  '/work/video-review',
  '/work/presentation-generation',
  '/work/ai-quality-review',
  '/work/ai-lab-production',
]
