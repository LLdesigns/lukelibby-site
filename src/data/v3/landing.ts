import { siteMeta } from '../site'

export const v3Brand = {
  name: 'Luke Libby',
  location: 'Tulsa, Oklahoma',
  linkedIn: siteMeta.linkedInUrl,
  portraitSrc: '/images/v3/luke-portrait.png?v=2',
  portraitAlt: 'Pencil portrait of Luke Libby with orange half-circle and cyan accent',
} as const

export const v3Nav = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
] as const

export const v3Hero = {
  eyebrow: 'Creative Technologist',
  eyebrowRole: 'Product Designer',
  titleBefore: 'I ',
  titleHighlight: 'help',
  titleAfter: ' teams move from friction to flow',
  lede: 'I partner with organizations to uncover operational bottlenecks, redesign workflows, and build the systems, processes, and technology that help teams create and deliver better work.',
  primaryCta: { label: 'Work With Me →', href: '#contact' },
  secondaryCta: { label: 'Explore My Work', href: '#work' },
} as const

export const v3Capabilities = {
  label: 'Capabilities',
  lead: 'From discovery to working products.',
  items: [
    {
      index: '01 / Discover',
      accent: 'orange' as const,
      title: 'Business & product strategy',
      body: "I'm naturally curious about how things work. I dig into complex problems, connect the dots between people and systems, and look for opportunities to make things better.",
    },
    {
      index: '02 / Build',
      accent: 'cyan' as const,
      title: 'Zero-to-one development',
      body: 'I love taking an idea from concept to reality. I experiment, prototype, and build solutions that combine thoughtful design with practical technology.',
    },
    {
      index: '03 / Enable',
      accent: 'green' as const,
      title: 'Technical enablement',
      body: "Good solutions should make people's lives easier. I help teams overcome obstacles, adopt better workflows, and get more out of the tools and systems they use.",
    },
  ],
}

export type V3SelectedCase = {
  slug: string
  href: string
  index: string
  accent: 'cyan' | 'green' | 'orange' | 'ink'
  title: string
  tags: string
  headline: string
  body: string
  result: string
  resultLabel: string
  image: string
  imageAlt: string
  imagePosition?: string
}

export const v3SelectedWork: {
  label: string
  lead: string
  moreHref: string
  moreLabel: string
  cases: V3SelectedCase[]
} = {
  label: 'Selected work / 0→1',
  lead: 'The problem determines the product. The outcome determines its value.',
  moreHref: '/work',
  moreLabel: 'More work →',
  cases: [
    {
      slug: 'video-review',
      href: '/work/video-review',
      index: '01 / Production systems',
      accent: 'cyan',
      title: 'Video Review',
      tags: 'Workflow design · Automation',
      headline: 'Redesigning a fragmented production pipeline.',
      body: 'Courses averaged 300 days to publish. Workflow discovery exposed disconnected review tools and opportunities to consolidate work. I developed Video Review, a unified review workspace with automated quality checks.',
      result: '40%',
      resultLabel: 'Faster time to publish',
      image: '/images/v3/abstract/videokit.jpg',
      imageAlt: 'Abstract geometric illustration of a video player, timeline, and review marks',
    },
    {
      slug: 'presentation-toolset',
      href: '/work/presentation-toolset',
      index: '02 / Authoring systems',
      accent: 'green',
      title: 'Presentation Toolset',
      tags: 'Product design · Standards',
      headline: 'Making consistent content easier to create.',
      body: 'Authors struggled to find assets and apply brand standards. Discovery led to a PowerPoint add-in that consolidated resources and brought quality guidance into the authoring workflow.',
      result: '48%',
      resultLabel: 'Faster presentation production',
      image: '/images/v3/abstract/slidekit.jpg',
      imageAlt: 'Abstract geometric illustration of stacked slides with chart and layout marks',
    },
    {
      slug: 'ai-quality-review',
      href: '/work/ai-quality-review',
      index: '03 / Applied AI',
      accent: 'orange',
      title: 'AI Quality Review',
      tags: 'AI · Content intelligence',
      headline: 'Improving content generation and review.',
      body: 'I developed AI-assisted workflows for extracting learning objectives, generating content and supporting review, with feedback from authors and the content quality team.',
      result: '15',
      resultLabel: 'Authors in pilot',
      image: '/images/v3/abstract/ai-quality-review.jpg',
      imageAlt: 'Abstract geometric illustration of inputs flowing through a network into a review result',
    },
    {
      slug: 'ovrmaps',
      href: '/work/ovrmaps',
      index: '04 / Independent product',
      accent: 'ink',
      title: 'OVRmaps',
      tags: 'Geospatial · Mobile · Offline',
      headline: 'Connecting trail management and exploration.',
      body: 'Designed and built a mapping platform spanning trail surveying, network authoring, offline maps and adventure recording.',
      result: '0→1',
      resultLabel: 'Independent product development',
      image: '/images/v3/abstract/ovrmaps.jpg',
      imageAlt: 'Abstract geometric illustration of a mapped landscape with connected trail nodes',
    },
  ],
}

export const v3About = {
  label: 'About me',
  lead: 'Creative technologist and product designer based in Tulsa, Oklahoma.',
  body: 'I spent ten-plus years at Pluralsight building learning products and production systems, then took that craft into independent work across AI workflows, internal tools, and outdoor products. Outside of work you will usually find me on a mountain bike, out Jeeping, or chasing trails somewhere with a map and a little too much curiosity. I care about clear UX, education, and making complex systems feel simple for the people who use them.',
  photoSrc: '/images/v3/luke-about.png',
  photoAlt: 'Luke Libby in a plaid shirt and orange Simms hat',
  stats: [
    { value: '12', label: 'Years of experience' },
    { value: '60+', label: 'Hands-on labs teaching in Python, R and SQL' },
    { value: '200+', label: 'Video courses supported through production' },
    { value: '100+', label: 'SMEs assisted through production' },
  ],
}

export const v3Contact = {
  title: 'Work with me',
  body: 'Open to conversations about consulting, product collaborations, and full-time opportunities.',
  email: 'lukelibbydesigns@gmail.com',
  ctaLabel: 'Connect on LinkedIn →',
  ctaHref: siteMeta.linkedInUrl,
  resumeLabel: 'Download Resume',
}

export type V3WorkTile = {
  id: string
  title: string
  href: string
  image: string
  imageAlt: string
  type: string
  /** What was shipped — platform / delivery format under the title */
  form: string
}

/** Full work index for the My Work grid page. */
export const v3AllWork: V3WorkTile[] = [
  {
    id: 'videokit',
    title: 'Video Review',
    href: '/work/video-review',
    image: '/images/v3/abstract/videokit.jpg',
    imageAlt: 'Abstract geometric illustration of a video player, timeline, and review marks',
    type: 'Video',
    form: 'Desktop application & web app',
  },
  {
    id: 'ovrmaps',
    title: 'OVRmaps',
    href: '/work/ovrmaps',
    image: '/images/v3/abstract/ovrmaps.jpg',
    imageAlt: 'Abstract geometric illustration of a mapped landscape with connected trail nodes',
    type: 'Mapping',
    form: 'Android · Web app · Desktop app',
  },
  {
    id: 'slidekit',
    title: 'Presentation Toolset',
    href: '/work/presentation-toolset',
    image: '/images/v3/abstract/slidekit.jpg',
    imageAlt: 'Abstract geometric illustration of stacked slides with chart and layout marks',
    type: 'EdTech',
    form: 'PowerPoint add-in',
  },
  {
    id: 'plottr',
    title: 'Presentation Generation',
    href: '/work/presentation-generation',
    image: '/images/v3/abstract/plottr.jpg',
    imageAlt: 'Abstract geometric illustration of stacked windows, layout cards, and diagram marks',
    type: 'Diagrams',
    form: 'Web app',
  },
  {
    id: 'luma',
    title: 'AI Quality Review',
    href: '/work/ai-quality-review',
    image: '/images/v3/abstract/ai-quality-review.jpg',
    imageAlt: 'Abstract geometric illustration of inputs flowing through a network into a review result',
    type: 'Learning',
    form: 'Headless CLI · HTML output',
  },
  {
    id: 'wyldtracks',
    title: 'WyldTracks',
    href: '/work/wyldtracks',
    image: '/images/v3/abstract/wyldtracks.jpg',
    imageAlt: 'Abstract geometric illustration of a frog in a field observation viewfinder',
    type: 'Wildlife',
    form: 'PWA',
  },
  {
    id: 'ai-lab-production',
    title: 'AI-Assisted Lab Production',
    href: '/work/ai-lab-production',
    image: '/images/v3/abstract/ai-lab-production.jpg',
    imageAlt: 'Abstract geometric illustration of a dashboard flowing into generated content cards',
    type: 'Workflow',
    form: 'Headless',
  },
  {
    id: 'play-it-pro',
    title: 'Play It Pro',
    href: '/work/play-it-pro',
    image: '/images/v3/abstract/play-it-pro.jpg',
    imageAlt: 'Abstract geometric illustration of a guitar with lesson structure marks',
    type: 'Music',
    form: 'PWA',
  },
]
