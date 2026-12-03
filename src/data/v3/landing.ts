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
  eyebrow: 'AI-Native Product Builder',
  eyebrowRole: 'Creative Technologist',
  titleBefore: 'I ',
  titleHighlight: 'help',
  titleAfter: ' teams move from friction to flow',
  lede: [
    "I'm a designer, builder, and naturally curious person. I use AI coding agents to turn ideas into working software, whether that's solving a frustrating business problem or building something I wish existed.",
    'From the first sketch to the production release, I enjoy figuring out how all the pieces fit together.',
  ],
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
      body: 'What if we could understand the quality of a technical course without manually reviewing every minute of it? An agentic AI system built around semantic reasoning, instructional quality, and verifiable findings.',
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

export const v3HowIWork = {
  label: 'How I work',
  items: [
    {
      accent: 'orange' as const,
      title: 'Be curious first.',
      body: 'I like understanding why a problem exists before deciding what needs to be built.',
    },
    {
      accent: 'cyan' as const,
      title: 'Everything is connected.',
      body: 'Good products are more than good interfaces. I care about the systems, relationships, and decisions underneath them.',
    },
    {
      accent: 'green' as const,
      title: 'Make it real.',
      body: 'A prototype is a great starting point, but I get the most satisfaction from building something people can actually use.',
    },
    {
      accent: 'ink' as const,
      title: 'Never stop tinkering.',
      body: "There's always something to learn, improve, simplify, or rethink. That's part of what makes building things fun.",
    },
  ],
}

export const v3About = {
  label: 'About me',
  lead: 'Creative technologist and product designer based in Tulsa, Oklahoma.',
  paragraphs: [
    "I've always enjoyed figuring out how things work, but probably more than that, I've enjoyed figuring out how they could work better.",
    'I spent over 12 years at Pluralsight, starting in video production, moving into hands-on technical learning, and eventually finding myself designing and building the very tools that supported those workflows.',
    "I'm a designer by education, a technologist by curiosity, and a product builder by practice. AI coding agents like Cursor, Claude Code, and Codex have become a natural extension of how I work, allowing me to take the things I design and turn them into functioning software.",
    'I enjoy the entire process. Understanding the problem, sketching out ideas, figuring out the underlying systems, building, breaking things, fixing them, and eventually getting something into someone\'s hands.',
    "When I'm not behind a computer, I'm probably somewhere in the woods, exploring a new trail, playing guitar, or getting distracted by another idea for something to build.",
  ],
  photoSrc: '/images/v3/luke-about.png',
  photoAlt: 'Luke Libby in a plaid shirt and orange Simms hat',
  stats: [
    { value: '12+', label: 'Years of solving problems with technology' },
    { value: '7', label: 'Products built from the ground up' },
    { value: '0 → 1', label: 'From an idea to working software' },
    { value: 'AI-Native', label: 'How I build, not just what I build' },
  ],
}

export const v3Contact = {
  title: 'Have something in mind?',
  paragraphs: [
    "Maybe there's a process at your company that nobody enjoys. Maybe you're juggling five different tools to accomplish one thing. Or maybe you've had an idea for a product but haven't quite figured out how to bring it to life.",
    "That's the kind of work I enjoy.",
    'I work with people to understand their problems, design thoughtful solutions, and build functioning software using AI-native development.',
  ],
  services: [
    {
      accent: 'orange' as const,
      title: 'Product Development',
      body: 'From the napkin sketch to something people can actually use.',
      items: [
        'Product discovery',
        'UX/UI design',
        'System architecture',
        'AI-directed development',
      ],
    },
    {
      accent: 'cyan' as const,
      title: 'AI & Intelligent Systems',
      body: 'Making AI useful, not just impressive.',
      items: [
        'Custom agents and workflows',
        'Multi-agent orchestration',
        'Knowledge and data systems',
        'Automated evaluation and validation',
      ],
    },
    {
      accent: 'green' as const,
      title: 'Internal Tools & Automation',
      body: "Because work doesn't always need to be as complicated as we've made it.",
      items: [
        'Custom business applications',
        'Workflow automation',
        'Data and API integrations',
        'Operational tools',
      ],
    },
    {
      accent: 'ink' as const,
      title: 'Ongoing Development',
      body: 'Building something is only the beginning.',
      items: [
        'Feature development',
        'Testing and debugging',
        'System improvements',
        'Product iteration',
      ],
    },
  ],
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
