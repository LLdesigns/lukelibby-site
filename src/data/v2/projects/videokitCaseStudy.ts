/** Video Review product-design case study content. Placeholders marked for later asset swap. */

export const videokitCaseStudy = {
  slug: 'video-review',
  title: 'Video Review',
  description:
    'How I identified a fragmented production pipeline at Pluralsight, researched stakeholders, shipped an automated scanner, and evolved it into a unified review workspace.',
  next: { label: 'Presentation Toolset', href: '/work/presentation-toolset' },
  hero: {
    eyebrow: 'Pluralsight / 0 to 1 Internal Product',
    title: 'Video Review',
    intro:
      "Video Review began as an automated video quality scanner and evolved into a centralized review platform for Pluralsight's content production pipeline. I initiated the work, led discovery through deployment, and brought content quality, peer, video, and technical reviews into one shared workspace.",
    meta: [
      { label: 'Role', value: 'Creative Technologist' },
      { label: 'Company', value: 'Pluralsight' },
      { label: 'Project Type', value: '0-to-1 Internal Enterprise Product' },
      {
        label: 'Responsibilities',
        value:
          'Product Discovery, Research, Product Strategy, UX/UI Design, Prototyping, Implementation, Testing, and Iteration',
      },
      {
        label: 'Stakeholders',
        value:
          'Video Production, Content Quality, Peer Reviewers, Technical Reviewers, and External SMEs',
      },
      { label: 'Technology', value: 'Python, TypeScript, FFmpeg, PyDub, AWS, Figma' },
    ],
  },
  problem: {
    id: 'problem',
    nav: 'Problem',
    label: '01 / The Problem',
    title: 'A fragmented production pipeline.',
    paragraphs: [
      'At Pluralsight, technical courses averaged roughly 180 days from development to publication. Video production and review were a clear opportunity: disconnected tools, repetitive manual checks, and separate feedback loops meant even straightforward issues could trigger extra review cycles.',
    ],
    issues: [
      {
        title: 'Fragmented feedback',
        body: 'Review activity was distributed across multiple tools and communication channels.',
      },
      {
        title: 'Repetitive manual checks',
        body: 'Production specialists spent time identifying technical issues that could potentially be detected automatically.',
      },
      {
        title: 'Delayed feedback',
        body: 'SMEs often discovered production problems after submitting content for formal review.',
      },
      {
        title: 'Limited visibility',
        body: 'Understanding the status of a clip or outstanding revisions required information from multiple sources.',
      },
    ],
    timeCost: {
      eyebrow: 'Before Video Review / Time cost',
      title: 'Human review stretched how long courses took to publish.',
      meta: 'Illustrative full-course path · Estimated working days · Two review rounds.',
      source: 'Based on supplied estimates',
      summary: [
        {
          label: 'Time to publish',
          value: '180 days',
          tone: 'total' as const,
        },
        {
          label: 'Human review (within that)',
          value: '50–65 days',
          tone: 'review' as const,
        },
        {
          label: 'SME revisions',
          value: 'Up to 2 weeks',
          tone: 'revision' as const,
        },
      ],
      courseTimeline: {
        label: '01 / Entire time-to-publish timeline',
        start: 'Day 0',
        end: '180',
        segments: [
          {
            label: 'Course production · 122 days',
            days: 122,
            tone: 'production' as const,
          },
          { label: 'Review cycle', days: 22, tone: 'review' as const },
          { label: 'SME fixes', days: 14, tone: 'revision' as const },
          { label: 'Review 2', days: 22, tone: 'review' as const },
        ],
        markers: [
          { at: 122, label: '122' },
          { at: 180, label: '180' },
        ],
      },
      reviewZoom: {
        label: '02 / Expanded view of the ~58-day review cycle',
        start: '122',
        end: '180',
        segments: [
          {
            label: 'Human review 1: ~22 working days',
            days: 22,
            tone: 'review' as const,
          },
          {
            label: 'SME fixes: up to 2 weeks',
            days: 14,
            tone: 'revision' as const,
          },
          {
            label: 'Human review 2 / spot check: ~22 working days',
            days: 22,
            tone: 'review' as const,
          },
        ],
      },
      assumptions:
        '180 days is total time to publish and already includes the review cycle (about 50–65 days). Video Review focused on shortening review elapsed time so internal teams could spend less time on repetitive inspection and more on higher-value work such as training. SME revision time was reported at up to two weeks. Timing is illustrative, not measured.',
    },
  },
  discovery: {
    id: 'discovery',
    nav: 'Discovery',
    label: '02 / Discovery',
    title: 'Understanding the people behind the process.',
    paragraphs: [
      'I interviewed stakeholders across video production and content quality—starting with 15 conversations, expanding to 30, then continuing through demos and feedback as the product evolved—to find where automation and shared context could remove unnecessary effort.',
    ],
    stages: [
      { title: 'Initial discovery', detail: '15 stakeholder interviews' },
      { title: 'Expanded discovery', detail: '30 stakeholder interviews' },
      {
        title: 'Ongoing validation',
        detail: 'Stakeholder reviews, product demonstrations, and feedback during development',
      },
    ],
    focus: [
      'Existing review workflows',
      'Repetitive quality checks',
      'Manual production tasks',
      'Feedback communication',
      'Review bottlenecks',
      'Production standards',
      'Opportunities for automation',
      'Needs across different stakeholder groups',
    ],
    themes: [
      {
        title: 'Automation opportunities',
        body: 'Some production requirements could be evaluated programmatically.',
      },
      {
        title: 'Workflow fragmentation',
        body: 'Reviewers and SMEs needed better access to shared context and feedback.',
      },
      {
        title: 'Earlier feedback',
        body: 'Identifying issues sooner could reduce unnecessary revision work.',
      },
    ],
  },
  firstRelease: {
    id: 'first-release',
    nav: 'First release',
    label: '03 / First Release',
    title: 'Starting with a focused solution.',
    paragraphs: [
      'Following initial discovery, I developed a working Python-based desktop scanner to automate routine video quality checks. The prototype allowed me to validate technical feasibility within existing constraints and gather hands-on feedback from stakeholders. As research expanded, those findings informed the transition to a TypeScript-based web application that could integrate automated analysis directly into the production workflow.',
    ],
    checks: [
      'Audio loudness and peaks',
      'Silence detection',
      'Audio noise',
      'Black frames',
      'Video production requirements',
    ],
  },
  iteration: {
    id: 'iteration',
    nav: 'Iteration',
    label: '04 / Iteration',
    title: 'The first solution revealed the next problem.',
    paragraphs: [
      'The initial analysis interface gave teams control over more than 70 individual quality checks, from audio levels to black frames and face-to-camera requirements.',
      'While the flexibility addressed stakeholder requests, testing revealed a usability problem: users had to understand which checks to enable for different types of content.',
      'I simplified the experience by replacing individual settings with three content-based presets: Audio, Video, and Face to Camera. This reduced configuration decisions while preserving the underlying analysis capabilities.',
    ],
    beforeAfter: {
      before: {
        title: 'Before: Individual analyzer settings',
        body: 'Early interfaces exposed individual analysis options, requiring users to configure checks manually.',
      },
      after: {
        title: 'After: Content-based presets',
        body: 'The interface evolved to offer presets based on content type, reducing the need to understand and configure each analyzer individually.',
        presets: ['Audio', 'Video', 'Face to camera'],
      },
    },
    validation: [
      'Internal product demonstrations',
      'Stakeholder reviews',
      'Feedback collection',
      'Functional testing',
      'Bug identification and resolution',
      'Workflow refinement',
      'Testing with intended users',
    ],
  },
  evolution: {
    id: 'evolution',
    nav: 'Evolution',
    label: '05 / Product Evolution',
    title: 'From automated analysis to a shared review process.',
    paragraphs: [
      'The initial scanner reduced repetitive quality checks, but it addressed only one part of content review. Feedback still came from multiple teams, each with its own process.',
      'I expanded Video Review to bring content quality, peer, video, and technical review into a shared workspace. Subject matter experts could communicate directly with reviewers, respond to feedback, and track issues through resolution.',
      'The product evolved through three stages:',
    ],
    phases: [
      {
        title: '01',
        subtitle: 'Automated Scanner',
        detail: 'Automated routine production checks.',
      },
      {
        title: '02',
        subtitle: 'Review Interface',
        detail: 'Connected analysis results directly to the content being reviewed.',
      },
      {
        title: '03',
        subtitle: 'Unified Review',
        detail: 'Brought multiple review disciplines and their feedback into one workspace.',
      },
    ],
    adoption:
      'Video Review progressed from early testing to use by three internal teams and external contractors.',
  },
  solution: {
    id: 'solution',
    nav: 'Solution',
    label: '06 / The Solution',
    title: 'One place to review, communicate, and resolve issues.',
    paragraphs: [
      'Video Review combined automated analysis, media playback, and feedback within a shared review experience.',
      'Reviewers could examine findings in context, communicate issues, and follow revisions. Subject matter experts could respond directly to reviewers, address feedback, and mark issues resolved without relying on separate communication channels.',
      'Automated checks identified potential problems, while human reviewers determined which findings required action.',
    ],
    concepts: [
      {
        title: 'Context',
        body: 'Keep course content, media, and review information together.',
      },
      {
        title: 'Analysis',
        body: 'Surface potential production issues alongside the content being reviewed.',
      },
      {
        title: 'Collaboration',
        body: 'Enable two-way communication, feedback tracking, and issue resolution between SMEs and reviewers.',
      },
    ],
  },
  impact: {
    id: 'impact',
    nav: 'Impact',
    label: '07 / Impact',
    title: 'Less repetitive work. Faster production.',
    paragraphs: [
      'Video Review reduced repetitive quality-assurance work by identifying common production issues earlier and supporting a more centralized review process.',
      'The project targeted a 30% improvement in time to publish and achieved a reported 40% improvement.',
    ],
    metrics: [
      { value: '40%', label: 'Reported improvement in time to publish' },
      { value: '75+', label: 'Automated quality checks' },
      { value: '4', label: 'Review disciplines in one workspace' },
    ],
  },
  reflection: {
    id: 'reflection',
    nav: 'Reflection',
    label: '08 / Reflection',
    title: 'What I would do differently.',
    paragraphs: [
      "I'd introduce simpler, task-based controls earlier in development.",
      'Initially, I focused on making the scanner flexible enough to accommodate different production requirements. That resulted in more than 70 configurable checks, which gave reviewers control but also introduced unnecessary complexity.',
      "Testing helped me recognize that users didn't need to understand every technical setting. They needed confidence that the right checks were being applied.",
      "If I started again, I'd design around common review scenarios from the beginning, keeping advanced configuration available without making it part of the everyday experience.",
    ],
  },
} as const
