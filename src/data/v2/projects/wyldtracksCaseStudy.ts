import type { VkEditorialCaseStudy } from './vkCaseStudyTypes'

export const wyldtracksCaseStudy: VkEditorialCaseStudy = {
  slug: 'wyldtracks',
  title: 'WyldTracks',
  crumb: 'WyldTracks',
  description:
    'A wildlife observation platform I designed, built, and launched independently: photo-first capture, scientific context, and optional identification in one journal.',
  next: { label: 'AI-Assisted Lab Production', href: '/work/ai-lab-production' },
  hero: {
    eyebrow: 'Independent product',
    title: 'WyldTracks',
    lede: 'Photo-First Wildlife Journal',
    intro:
      'A wildlife observation platform I independently designed, built, and launched. It brings field journaling, scientific context, and AI-assisted identification into one experience for everyday explorers and working biologists.',
    meta: [
      { label: 'Status', value: 'Published · wyldtracks.com' },
      { label: 'Platform', value: 'Progressive Web App' },
      {
        label: 'Responsibilities',
        value:
          'Product Strategy, UX/UI Design, User Research, Systems Architecture, AI Orchestration, Independent Development, Project Lead',
      },
    ],
    media: {
      id: 'wyldtracks-hero',
      label: 'WyldTracks',
      src: '/images/v2/wyldtracks-field.jpg',
      alt: 'A tree frog in the woods beside WyldTracks on a phone and a wider journal on a tablet',
      aspect: '16 / 10',
    },
  },
  sections: [
    {
      id: 'problem',
      nav: 'Problem',
      label: '01 / The Problem',
      title: 'Documentation should start like a sighting.',
      paragraphs: [
        'The idea started with a biologist I know who wanted a better way to document the wildlife he encountered in the field. He wanted to record observations, verify findings, and share discoveries with friends and fellow scientists.',
        'I researched existing tools and interviewed biologists about their workflows. There were specialized applications for birding, plants, and specific animal groups, but I kept returning to the same question: why couldn’t documenting wildlife be as simple as taking a photograph?',
        'The opportunity was not another identification app. It was to make scientific observation more accessible without losing the depth that makes a field record valuable.',
      ],
    },
    {
      id: 'research',
      nav: 'Research',
      label: '02 / User Research',
      title: 'Two audiences, one journal.',
      paragraphs: [
        'The research showed two different needs. A casual explorer may only want to know what animal they encountered. A biologist may need environment, behavior, location, and other context for the observation to be useful later.',
        'I drew on learning design—cognitive load and staged understanding—to decide how much information someone should see on first open versus when they drill into a record.',
        'The experience is progressive: simple for someone new, with more scientific detail available when it is needed. Capture the encounter first. Add depth when it matters.',
      ],
    },
    {
      id: 'design',
      nav: 'Design',
      label: '03 / Product Design',
      title: 'Camera first, form second.',
      paragraphs: [
        'I tested two ways to begin an observation with 20 people, using in-app analytics and interviews. Starting with a form left people unsure what they were supposed to enter. Starting with the camera fit a sighting that does not wait.',
        'The observation opens on the photograph. An editable record follows, and identification stays optional. The interface is built for outdoors: readable type, generous touch targets, and actions that can be used quickly.',
      ],
      media: [
        {
          id: 'wyldtracks-capture',
          label: 'Capture',
          src: '/images/wyldtracks/screen-capture.webp',
          alt: 'New observation, with the photograph as the current step and identification still ahead',
          caption: 'The photograph is the start. Identify waits until after the encounter.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
      ],
    },
    {
      id: 'ai',
      nav: 'AI',
      label: '04 / AI in the Experience',
      title: 'Assist interpretation; keep the record human.',
      paragraphs: [
        'A photograph can show what an animal looks like. It does not necessarily capture behavior, sound, habitat, or the circumstances of the encounter.',
        'The experience combines the visual evidence with scientific context and the observer’s own notes, without turning every sighting into a questionnaire.',
        'The AI assists with interpretation. The person still decides what belongs in the record and whether a suggestion is close enough to keep.',
      ],
      media: [
        {
          id: 'wyldtracks-journal',
          label: 'Journal',
          src: '/images/wyldtracks/screen-journal.webp',
          alt: 'Journal entry for an Eastern Gray Tree Frog, with the photograph and the suggested identification still open to review',
          caption:
            'The suggestion stays attached to the photograph. The person decides what belongs in the record.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
      ],
    },
    {
      id: 'build',
      nav: 'Build',
      label: '05 / From Idea to Alpha',
      title: 'Owned end to end.',
      paragraphs: [
        'I owned the product from the concept through the working alpha. I designed the interface in Figma, defined the flows and how the pieces fit together, and used AI-assisted development to implement and refine it. The product had to be a Progressive Web App so it could reach the devices people already carry, and so I could iterate without separate native releases.',
      ],
      stages: [
        { title: 'Interface', detail: 'The screens and components, designed in Figma.' },
        { title: 'Flows', detail: 'How a sighting is captured, reviewed, and returned to.' },
        {
          title: 'Structure',
          detail: 'How the photograph, the notes, and a suggestion stay one record.',
        },
        {
          title: 'AI-assisted build',
          detail: 'Models sped up implementation. They did not choose the product.',
        },
        {
          title: 'Feedback cycles',
          detail: 'Release a change, test it, and keep what holds up in use.',
        },
      ],
    },
    {
      id: 'outcome',
      nav: 'Results',
      label: '06 / Results',
      title: 'Photo first, details when they matter.',
      paragraphs: [
        'WyldTracks is published on the web and gathering feedback: a personal wildlife journal, a way to capture an observation, and screens for exploring and sharing what was found. The longer view includes community-supported observations and a deeper reading of wildlife patterns. The first product stays narrower than that on purpose.',
      ],
      media: [
        {
          id: 'wyldtracks-home',
          label: 'Home',
          src: '/images/wyldtracks/screen-home.webp',
          alt: 'Home screen with the latest observation and a way to log a new sighting',
          caption: 'The return screen. The last sighting is still there.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
        {
          id: 'wyldtracks-layers',
          label: 'Map layers',
          src: '/images/wyldtracks/screen-layers.webp',
          alt: 'WyldTracks map layers open on a phone, with trails, a wildlife overlay, and habitat zones turned on over a satellite map',
          caption: 'Observations, trails, and habitat zones, on a satellite basemap.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
      ],
      compare: {
        left: {
          id: 'wyldtracks-journal-mobile',
          label: 'Mobile',
          src: '/images/wyldtracks/screen-journal.webp',
          alt: 'Journal on a phone, open to an Eastern Gray Tree Frog entry',
          caption: 'The entry, at the size of the moment it was recorded.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
        right: {
          id: 'wyldtracks-journal-desktop',
          label: 'Desktop',
          src: '/images/wyldtracks/screen-capture-desktop.jpg',
          alt: 'WyldTracks capture flow on desktop, with field photos as the first step',
          caption: 'The same capture flow, with room to work on a wider screen.',
          aspect: '16 / 10',
        },
      },
      takeaway:
        'Casual explorers and working biologists share one journal, but they do not need the same depth on first open. The published product stays focused on recording the sighting before a form or identification step gets in the way.',
    },
  ],
}