import type { VkEditorialCaseStudy } from './vkCaseStudyTypes'

export const ovrmapsCaseStudy: VkEditorialCaseStudy = {
  slug: 'ovrmaps',
  title: 'OVRmaps',
  crumb: 'OVRmaps',
  description:
    'An outdoor platform for maps, GPS recording, location-based observations, and community sharing. Navigation and unpublished studio tools are still in progress.',
  next: { label: 'WyldTracks', href: '/work/wyldtracks' },
  hero: {
    eyebrow: 'Independent product',
    title: 'OVRmaps',
    lede: 'Outdoor Maps You Can Add To',
    intro:
      'I founded OVRmaps to connect outdoor exploration with the knowledge people gather along the way. The product brings together maps, GPS recording, location-based observations, and community sharing. I own product strategy, UX/UI, and systems design, use AI-assisted development to move from workflow ideas to working software, and refine the experience by taking it outdoors and acting on feedback.',
    meta: [
      { label: 'Status', value: 'Published · ovrmaps.com' },
      { label: 'Platforms', value: 'Mobile + web' },
      {
        label: 'Responsibilities',
        value:
          'Product Strategy, UX/UI Design, Field Research, Systems Design, AI-Assisted Development, Project Lead',
      },
    ],
    media: {
      id: 'ovrmaps-hero',
      label: 'OVRmaps',
      src: '/images/v3/abstract/ovrmaps.jpg',
      alt: 'Abstract visual for OVRmaps outdoor mapping',
      aspect: '16 / 10',
    },
  },
  sections: [
    {
      id: 'problem',
      nav: 'Problem',
      label: '01 / The Problem',
      title: 'Pins need context.',
      paragraphs: [
        'The idea came from my own time off-road and outdoors. I could save a route or mark a location, but the information I wanted to contribute often needed more context: what I found, why it mattered, and what another person should know before arriving.',
        'A campsite, an obstacle, and a trailhead might all appear as pins, but they serve different needs. I wanted to make those differences useful, and connect the information to people who could benefit from it.',
        'That became the foundation of OVRmaps: a map people can help keep relevant through their experiences. Off-road and overlanding communities are the initial focus. The broader vision supports people exploring by vehicle, motorcycle, bicycle, foot, or paddle.',
      ],
    },
    {
      id: 'approach',
      nav: 'Approach',
      label: '02 / Approach',
      title: 'Record, observe, share.',
      paragraphs: [
        'As the founder and independent builder, I work across the full product: audience and direction, interfaces and workflows across mobile and desktop, how recordings, routes, observations, and community contributions relate, AI-assisted implementation, and field testing that turns feedback into the next change.',
        'I organized the experience around three connected jobs. Together, these workflows connect a personal outdoor experience with information someone else can use.',
      ],
      items: [
        {
          title: 'Record',
          body: 'Preserve an outing as a GPS track that can be saved and revisited. Recording gives people a record of where they went and a starting point for sharing their experience.',
        },
        {
          title: 'Observe',
          body: 'Understand the road or trail beneath them and capture useful details along the way. Campsites, obstacles, and points of interest give observations a clear purpose.',
        },
        {
          title: 'Share',
          body: 'Bring those discoveries to other people through community posts and crews. The map provides location; the contribution adds context.',
        },
      ],
      media: [
        {
          id: 'ovrmaps-ia-board',
          label: 'Early boards',
          src: '/images/v2/ovrmaps/working/app-ia-whiteboard.jpg',
          alt: 'Whiteboard with OVRmaps navigation list, trail ticket details, a phone feed sketch, and a map-to-discover information architecture diagram',
          caption:
            'Working board: navigation, trail tickets, feed sketch, and the map-to-discover path.',
          aspect: '16 / 10',
        },
      ],
    },
    {
      id: 'field-design',
      nav: 'Field',
      label: '03 / Field Design',
      title: 'Designing for glare, motion, and stops.',
      paragraphs: [
        'On mobile, I wanted the first screen to answer immediate questions: Where am I? What is around me? How do I start recording? The interface opens directly onto the map. Recording, layers, search, and observation tools remain close to the terrain they affect. Large targets and restrained controls help keep the experience readable without surrounding the map with competing actions.',
        'Field use continues to shape those decisions. A control that feels accessible at a desk can become awkward when moving, dealing with glare, or checking the phone briefly at a stop.',
        'OVRmaps brings together roads, trails, terrain, and other outdoor information. I use layer grouping, legends, marker types, and basemap choices to make the map easier to interpret. A guiding distinction is that mapped geometry and current conditions are different kinds of information.',
      ],
      media: [
        {
          id: 'ovrmaps-field-map',
          label: 'Field',
          src: '/images/v2/ovrmaps/product-field-map.jpg',
          alt: 'OVRmaps Field on a phone with Start Recording and map tools on the right',
          caption: 'The mobile map brings recording, search, and field tools into one view.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
      ],
      compare: {
        left: {
          id: 'ovrmaps-outdoor',
          label: 'Outdoor',
          src: '/images/v2/ovrmaps/living-outdoor.jpg',
          alt: 'Silverton area rendered in an outdoor map style',
          caption: 'Outdoor and satellite views support different ways of reading the same place.',
          aspect: '16 / 10',
        },
        right: {
          id: 'ovrmaps-satellite',
          label: 'Satellite',
          src: '/images/v2/ovrmaps/living-satellite.jpg',
          alt: 'Silverton area rendered on satellite imagery',
          caption: 'Satellite fills in what the line work alone cannot show.',
          aspect: '16 / 10',
        },
      },
    },
    {
      id: 'product-decisions',
      nav: 'Decisions',
      label: '04 / Product Decisions',
      title: 'Three choices that shape the experience.',
      paragraphs: [
        'Search moves someone from a place name to terrain they can inspect. Studio is a separate authoring surface for connected trail networks—recording segments, placing junctions, and editing nodes. Studio is an evolving authoring environment and is not generally available; search and Field are the published surfaces.',
      ],
      items: [
        {
          title: 'Identify the trail without asking people to plan a route.',
          body: 'OVRsense is being developed around that need, starting with identifying the road or trail beneath the user. The inspector sheet surfaces what is known about that feature (name, class, length) while Start Recording stays available on the map.',
        },
        {
          title: 'Give observations enough structure to be useful.',
          body: 'The capture sheet starts with one question: what did you find? Point of Interest, Obstacle, and Camp / Stay set the job of the pin before any details are entered.',
        },
        {
          title: 'Design mobile and desktop around different moments.',
          body: 'Mobile supports the immediate field experience: recording, inspecting, searching, and capturing observations. Desktop provides more space for reviewing saved information and working through denser authoring tasks.',
        },
      ],
      media: [
        {
          id: 'ovrmaps-inspector',
          label: 'Trail inspector',
          src: '/images/v2/ovrmaps/field-inspector.jpg',
          alt: 'Field trail inspector open on Boardstand with class, length, and Ask about this trail',
          aspect: '9 / 19.5',
          size: 'phone',
        },
        {
          id: 'ovrmaps-add-marker',
          label: 'Capture',
          src: '/images/v2/ovrmaps/field-add-marker.jpg',
          alt: 'Field sheet asking what you found: Point of Interest, Obstacle, or Camp / Stay',
          aspect: '9 / 11',
          size: 'phone',
        },
        {
          id: 'ovrmaps-search',
          label: 'Search',
          src: '/images/v2/ovrmaps/field-search.jpg',
          alt: 'Field search results with distance cards over the map',
          caption: 'Type a place name; results move the map to terrain you can inspect.',
          aspect: '9 / 19.5',
          size: 'phone',
        },
      ],
    },
    {
      id: 'outcome',
      nav: 'Results',
      label: '05 / Results',
      title: 'Context is harder than placing a pin.',
      paragraphs: [
        'OVRmaps is published at ovrmaps.com and gathering feedback, with recording, trail inspection, observations, offline preparation, and early community features at different stages of maturity. Current work focuses on strengthening the core field experience and developing the ways people contribute and share.',
      ],
      takeaway:
        'The shift that has stayed with me is less about adding more map layers and more about whether a contribution helps the next person—typed observations, clear actions, and context that matches what they need before they arrive.',
    },
  ],
}