export type HoneycombArt =
  | 'luma'
  | 'video'
  | 'video-web'
  | 'slides'
  | 'plottr'
  | 'lab'
  | 'play'

export type HoneycombProject = {
  kind: 'project'
  id: string
  title: string
  type: string
  summary: string
  detail?: string
  image?: string
  imageAlt: string
  imagePosition?: string
  art?: HoneycombArt
  href?: string
}

export type HoneycombPhoto = {
  kind: 'photo'
  id: string
  image: string
  imageAlt: string
  imagePosition?: string
  caption: string
  detail?: string
}

export type HoneycombShape = {
  kind: 'shape'
  id: string
}

export type HoneycombItem = HoneycombProject | HoneycombPhoto | HoneycombShape

/** Photographs that fill the existing photo tiles. They do not sit between projects. */
export const v2PhotoTiles: HoneycombPhoto[] = [
  {
    kind: 'photo',
    id: 'columns',
    image: '/images/v2/columns.jpg',
    imageAlt: 'The Nashville Parthenon at night, columns lit from the side against black sky',
    imagePosition: '92% center',
    caption: 'Nashville Parthenon',
    detail: 'The Parthenon in Nashville at 2am. Taken on a Canon 50.',
  },
  {
    kind: 'photo',
    id: 'desert-sun',
    image: '/images/v2/desert-sun.jpg',
    imageAlt: 'A cholla in desert scrub under a bright sun and a dark cloud',
    imagePosition: '54% 58%',
    caption: 'Desert sun',
    detail: 'Cholla in the scrub, with the sun breaking through a building cloud.',
  },
  {
    kind: 'photo',
    id: 'train-486',
    image: '/images/v2/train-486.jpg',
    imageAlt: 'Steam locomotive 486 of the Durango and Silverton, with the engineer in the cab',
    imagePosition: '68% 48%',
    caption: 'Engine 486',
    detail: 'The Durango and Silverton locomotive, working along the rock.',
  },
  {
    kind: 'photo',
    id: 'moose',
    image: '/images/v2/moose.jpg',
    imageAlt: 'A bull moose in falling snow, framed by aspen and evergreen trunks',
    imagePosition: '70% 42%',
    caption: 'Moose',
    detail: 'A bull moose in the snow, seen between the trees.',
  },
  {
    kind: 'photo',
    id: 'fence-ridge',
    image: '/images/v2/fence-ridge.jpg',
    imageAlt: 'A weathered wooden fence leading toward arid mountains under a cloudy sky',
    imagePosition: 'center 45%',
    caption: 'Fence line',
    detail: 'A weathered fence running toward the ridge under a broken sky.',
  },
  {
    kind: 'photo',
    id: 'bison',
    image: '/images/v2/bison.jpg',
    imageAlt: 'A bison standing in dry grass, with bare winter trees behind it',
    imagePosition: '46% 58%',
    caption: 'Bison',
    detail: 'A bison in the grass, under a stand of bare branches.',
  },
  {
    kind: 'photo',
    id: 'night-stars',
    image: '/images/v2/night-stars.jpg',
    imageAlt: 'A dense star field and Milky Way above a black mountain silhouette',
    imagePosition: 'center 35%',
    caption: 'Night sky',
    detail: 'Stars over the ridge, with the Milky Way rising through the middle of the frame.',
  },
  {
    kind: 'photo',
    id: 'coast-rocks',
    image: '/images/v2/coast-rocks.jpg',
    imageAlt: 'Dark ocean water and white foam breaking over brown coastal rocks from above',
    imagePosition: '58% 45%',
    caption: 'Coastal rock',
    detail: 'Looking straight down as the tide works through the rock.',
  },
  {
    kind: 'photo',
    id: 'sunset-ridge',
    image: '/images/v2/sunset-ridge.jpg',
    imageAlt: 'Sunset light on a grassy ridge above water and distant mountains',
    imagePosition: 'center 55%',
    caption: 'Sunset ridge',
    detail: 'Grass catching the last light above the water.',
  },
  {
    kind: 'photo',
    id: 'saw-whet-owl',
    image: '/images/v2/saw-whet-owl.jpg',
    imageAlt: 'A Northern Saw-whet Owl perched on a thin branch beside a tree trunk',
    imagePosition: '42% 35%',
    caption: 'Saw-whet owl',
    detail: 'A Northern Saw-whet Owl on a bare branch, looking straight into the lens.',
  },
  {
    kind: 'photo',
    id: 'eiffel-tower',
    image: '/images/v2/eiffel-tower.jpg',
    imageAlt: 'The Eiffel Tower framed by trees against a blue sky with soft clouds',
    imagePosition: 'center 30%',
    caption: 'Eiffel Tower',
    detail: 'Looking up through the trees to the tower against a clear sky.',
  },
]

/** Projects in catalog order. Tiles without a page stay on the grid as placeholders. */
export const v2WorkHoneycomb: HoneycombItem[] = [
  {
    kind: 'project',
    id: 'videokit',
    title: 'Video Review',
    type: 'Video',
    summary: 'AI-Assisted Video Review',
    detail:
      'One review for the clip, the picture, and the finding, with a person still accepting or setting aside what a check reports.',
    imageAlt: 'Abstract geometric composition suggesting a video review workspace',
    art: 'video',
    href: '/work/video-review',
  },
  {
    kind: 'project',
    id: 'ovrmaps',
    title: 'OVRmaps',
    type: 'Mapping',
    summary: 'Outdoor Maps You Can Add To',
    detail:
      'A published outdoor platform for recording a trip and identifying the trail under you. Navigation and unpublished studio tools are not part of that claim.',
    image: '/images/v3/abstract/ovrmaps.jpg',
    imageAlt: 'Abstract geometric illustration of a mapped landscape with connected trail nodes',
    imagePosition: 'center',
    href: '/work/ovrmaps',
  },
  {
    kind: 'project',
    id: 'slidekit',
    title: 'Presentation Toolset',
    type: 'EdTech',
    summary: 'PowerPoint Standards Add-in',
    detail:
      'A PowerPoint add-in for catching standards problems while the author is still editing—28% less slide review time and 34% less slide creation time.',
    imageAlt: 'Abstract geometric composition suggesting presentation authoring tools',
    art: 'slides',
    href: '/work/presentation-toolset',
  },
  {
    kind: 'project',
    id: 'plottr',
    title: 'Presentation Generation',
    type: 'Diagrams',
    summary: 'Import, Review, and Export',
    detail:
      'A presentation review that brings a deck in, checks it, and sends it back out. The wide editor stayed a prototype.',
    imageAlt: 'Abstract geometric composition suggesting diagram and template workflows',
    art: 'plottr',
    href: '/work/presentation-generation',
  },
  {
    kind: 'project',
    id: 'luma',
    title: 'AI Quality Review',
    type: 'Learning',
    summary: 'Instructional Quality Analysis',
    detail:
      'AI-assisted instructional analysis that connects learning objectives to delivered evidence for human review.',
    imageAlt: 'Abstract geometric composition suggesting instructional evidence and review',
    art: 'luma',
    href: '/work/ai-quality-review',
  },
  {
    kind: 'project',
    id: 'wyldtracks',
    title: 'WyldTracks',
    type: 'Wildlife',
    summary: 'Photo-First Wildlife Journal',
    detail:
      'A wildlife observation platform for recording a sighting, keeping scientific context, and reviewing an identification.',
    image: '/images/v3/abstract/wyldtracks.jpg',
    imageAlt: 'Abstract geometric illustration of a frog in a field observation viewfinder',
    imagePosition: 'center',
    href: '/work/wyldtracks',
  },
  {
    kind: 'project',
    id: 'hands-on-labs',
    title: 'AI-Assisted Lab Production',
    type: 'Workflow',
    summary: 'AI-Assisted Lab Production',
    detail:
      'An AI-assisted lab pipeline from brief to publish—assisted drafts, with human review for instruction, code, and sign-off.',
    imageAlt: 'Abstract geometric illustration of a dashboard flowing into generated content cards',
    art: 'lab',
    href: '/work/ai-lab-production',
  },
  {
    kind: 'project',
    id: 'play-it-pro',
    title: 'Play It Pro',
    type: 'Music',
    summary: 'Structured Music Lessons',
    detail:
      'Block-based lessons for teachers, assignments and practice tasks for students—live on React and Supabase.',
    imageAlt: 'Abstract geometric illustration of a guitar with lesson structure marks',
    art: 'play',
    href: '/work/play-it-pro',
  },
]
