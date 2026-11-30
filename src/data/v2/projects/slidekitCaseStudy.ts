/** Presentation Toolset product-design case study content. Conceptual visuals only — no internal screenshots. */

export const slidekitCaseStudy = {
  slug: 'presentation-toolset',
  title: 'Presentation Toolset',
  description:
    'How research into Pluralsight’s content production lifecycle led me to build Presentation Toolset—a PowerPoint add-in that reduced presentation creation effort earlier in the process.',
  next: { label: 'Video Review', href: '/work/video-review' },
  hero: {
    eyebrow: 'Pluralsight / 0-to-1 Internal Product',
    title: 'Presentation Toolset',
    intro:
      'Presentation Toolset was an internal product I developed to reduce the time and effort required to create technical course presentations. The project emerged from a broader investigation into Pluralsight’s content production lifecycle—research that showed presentation development placed a substantial burden on SMEs, from organizing information and finding assets to meeting production standards. I helped translate those findings into a PowerPoint-based creation experience that brought presentation resources and quality guidance closer to the point of creation.',
    meta: [
      { label: 'Role', value: 'Creative Technologist' },
      {
        label: 'Focus',
        value:
          'Product Discovery, UX Research, Product Strategy, Design, Prototyping, Implementation',
      },
      {
        label: 'Users',
        value: 'Technical Course SMEs',
      },
      {
        label: 'Product',
        value: 'PowerPoint Add-in and Shared Asset Library',
      },
    ],
  },
  problem: {
    id: 'problem',
    nav: 'Problem',
    label: '01 / The Problem',
    title: 'Presentation creation was consuming too much time.',
    paragraphs: [
      'As part of a broader investigation into the course production lifecycle, we examined where SMEs and internal teams were spending time. Presentation development emerged as a significant part of content creation.',
      'SMEs were responsible for translating technical knowledge into clear educational presentations while also managing visual assets, layouts, formatting, and production requirements. These tasks created substantial manual effort before content ever reached production review.',
    ],
    issues: [
      {
        title: 'Content organization',
        body: 'SMEs needed to decide what belonged on each slide and how much information to present.',
      },
      {
        title: 'Asset discovery',
        body: 'Finding suitable visual resources required additional time and effort.',
      },
      {
        title: 'Production standards',
        body: 'SMEs had to understand and follow numerous presentation requirements.',
      },
      {
        title: 'Rework',
        body: 'Issues that were not resolved during creation could require correction later in production.',
      },
    ],
  },
  discovery: {
    id: 'discovery',
    nav: 'Discovery',
    label: '02 / Discovery',
    title: 'Understanding how SMEs actually worked.',
    paragraphs: [
      'Rather than starting with a predefined software solution, we investigated the tools and processes SMEs were already using. Research revealed that approximately 70% of SMEs worked in Microsoft PowerPoint.',
      'This finding was important because it showed that any solution requiring SMEs to abandon their existing environment would introduce an additional adoption barrier. The opportunity was to make their existing workflow more efficient.',
    ],
    focus: [
      'Presentation creation habits',
      'Existing tools',
      'Time spent creating slides',
      'Asset discovery',
      'Presentation structure',
      'Production standards',
      'Recurring quality issues',
      'Creation friction',
    ],
    finding: {
      value: '70%',
      label: 'of SMEs used PowerPoint',
      caption: 'From project discovery. This figure informed the product direction.',
    },
  },
  strategy: {
    id: 'strategy',
    nav: 'Strategy',
    label: '03 / Product Strategy',
    title: 'Meet SMEs where they already work.',
    paragraphs: [
      'The research influenced an important product decision: Presentation Toolset would be developed as a PowerPoint add-in. This allowed the experience to support familiar creation behavior while bringing helpful tools and resources into the existing workflow.',
      'The objective was to reduce the effort required to produce compliant, visually consistent educational presentations.',
    ],
    objectives: [
      {
        title: 'Reduce repetitive work',
        body: 'Make common presentation tasks easier to complete.',
      },
      {
        title: 'Improve access to resources',
        body: 'Bring reusable assets closer to the creation environment.',
      },
      {
        title: 'Support production standards',
        body: 'Help SMEs identify and address presentation requirements earlier.',
      },
    ],
    reasoning:
      'The key decision was to improve an established workflow rather than require a completely new one.',
  },
  firstSolution: {
    id: 'first-solution',
    nav: 'First solution',
    label: '04 / The First Solution',
    title: 'Bringing resources into the creation experience.',
    paragraphs: [
      'Presentation Toolset combined presentation resources and production guidance within PowerPoint. The initial solution focused on helping SMEs find useful assets, create consistent presentations, and address quality requirements earlier in the development process.',
      'A shared asset library supported reusable presentation resources, while automated and structured checks helped SMEs identify potential issues before formal review.',
    ],
    capabilities: [
      {
        title: 'Reusable assets',
        body: 'Access shared presentation resources.',
      },
      {
        title: 'Presentation guidance',
        body: 'Support consistent layouts and visual standards.',
      },
      {
        title: 'Quality checks',
        body: 'Identify potential presentation issues earlier.',
      },
      {
        title: 'PowerPoint integration',
        body: 'Keep the workflow inside the SME’s existing environment.',
      },
    ],
    technical:
      'Presentation Toolset was developed as a PowerPoint add-in with a supporting asset library using AWS S3. More than 120 presentation standards or requirements were consolidated into the product’s approach.',
  },
  iteration: {
    id: 'iteration',
    nav: 'Iteration',
    label: '05 / Testing and Iteration',
    title: 'Refining the experience through feedback.',
    paragraphs: [
      'Presentation Toolset evolved through stakeholder input, SME feedback, product demonstrations, and iterative development. The goal was to reduce the work required to create presentations without introducing another complicated process.',
      'Design decisions focused on simplifying access to resources and making production requirements easier to address during creation.',
    ],
    themes: [
      {
        title: 'Discoverability',
        body: 'Make useful resources easier to find.',
      },
      {
        title: 'Workflow integration',
        body: 'Keep assistance close to the task being performed.',
      },
      {
        title: 'Reduced complexity',
        body: 'Avoid requiring SMEs to understand every underlying presentation rule.',
      },
      {
        title: 'Earlier validation',
        body: 'Help surface potential issues before downstream production review.',
      },
    ],
    before: {
      title: 'Before',
      body: 'Presentation development involved separate resource discovery and manual standards checking.',
    },
    after: {
      title: 'After',
      body: 'A more integrated creation experience with resources and guidance available within the workflow.',
    },
  },
  solution: {
    id: 'solution',
    nav: 'Solution',
    label: '06 / The Solution',
    title: 'Reducing friction before content reached review.',
    paragraphs: [
      'Presentation Toolset brought presentation resources, creation assistance, and quality guidance closer to the point of creation. SMEs could work within PowerPoint while accessing reusable assets and addressing presentation requirements.',
      'The objective was to make high-quality presentation development easier and reduce avoidable corrections later in production.',
    ],
    principles: [
      {
        title: 'Create',
        body: 'Help SMEs structure and build presentations.',
      },
      {
        title: 'Reuse',
        body: 'Improve access to shared visual resources.',
      },
      {
        title: 'Validate',
        body: 'Surface potential quality issues earlier.',
      },
    ],
    videokitNote:
      'Presentation Toolset was an early step in addressing production issues closer to their source. Video Review later expanded the broader improvement effort into video quality assurance and review.',
  },
  impact: {
    id: 'impact',
    nav: 'Impact',
    label: '07 / Impact',
    title: 'Faster presentation production.',
    paragraphs: [
      'Presentation Toolset was adopted by up to 60 SMEs and contributed to a reported 48% improvement in presentation production speed. The product helped reduce effort associated with creation, asset discovery, and production-quality requirements.',
    ],
    metrics: [
      {
        value: '48%',
        label: 'Reported improvement in presentation production speed',
      },
      {
        value: '70%',
        label: 'SMEs using PowerPoint during discovery',
      },
      {
        value: 'Up to 60',
        label: 'SMEs using or onboarded to Presentation Toolset',
      },
    ],
  },
  reflection: {
    id: 'reflection',
    nav: 'Reflection',
    label: '08 / Reflection',
    title: 'Solving the immediate problem revealed new opportunities.',
    paragraphs: [
      'Presentation Toolset demonstrated the value of improving the creation experience within an established workflow. It also revealed opportunities to explore presentation creation beyond the limitations of a PowerPoint add-in.',
      'A subsequent product exploration, Presentation Generation, investigated a different approach through a web-hosted presentation environment. Unlike Presentation Toolset, Presentation Generation was not broadly distributed—it remained a hosted exploration rather than a general release.',
      'The central lesson was the importance of understanding user behavior before choosing a technical solution. Presentation Toolset addressed the immediate needs of SMEs by working within their existing environment. Later explorations considered how the experience might evolve when those constraints were reconsidered.',
    ],
  },
} as const
