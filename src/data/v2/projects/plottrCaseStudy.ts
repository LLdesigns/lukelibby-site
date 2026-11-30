import type { VkEditorialCaseStudy } from './vkCaseStudyTypes'

export const plottrCaseStudy: VkEditorialCaseStudy = {
  slug: 'presentation-generation',
  title: 'Presentation Generation',
  crumb: 'Presentation Generation',
  description:
    'The next step after Presentation Toolset: import a presentation, review it against the standards, lightly edit it, and export it, without treating the original file as the only source of truth.',
  next: { label: 'AI Quality Review', href: '/work/ai-quality-review' },
  hero: {
    eyebrow: 'Internal product',
    title: 'Presentation Generation',
    lede: 'Import, Review, and Export',
    intro:
      'Presentation Toolset could help inside PowerPoint. Presentation Generation was my attempt to make the presentation itself a document that could be imported, reviewed, and exported, including from Keynote. I owned the concept, the design, and the build. DevOps was outside my scope.',
    meta: [
      { label: 'Focus', value: 'Presentation review · Published' },
      {
        label: 'Responsibilities',
        value:
          'Product Strategy, UX/UI Design, Systems Design, AI-Assisted Implementation, Project Lead',
      },
    ],
    media: {
      id: 'plottr-hero',
      label: 'Presentation Generation',
      src: '/images/v3/abstract/plottr.jpg',
      alt: 'Abstract visual for presentation generation import and review',
      aspect: '16 / 10',
    },
  },
  sections: [
    {
      id: 'problem',
      nav: 'Problem',
      label: '01 / The Problem',
      title: 'Catch presentation issues before recording.',
      paragraphs: [
        'Review feedback suggested that about 60 percent of the issues showing up later were presentation problems. I wanted those caught before a camera locked them in. That figure is from review feedback, not a published study.',
        'SMEs were working from PowerPoint and Keynote templates. Updating the brand meant downloading templates and icons again, and the copies drifted. I looked at those tools, and at how other learning platforms expected an SME to work. External SMEs needed training slides. Internal teams needed decks that still looked like the brand.',
        'The decision was one canonical document shared by import, the on-screen review, and export, rendered as HTML. A deck could be visually impressive and still fail as instruction: the wrong depth, the wrong sequence, too much on the slide under Bloom’s taxonomy and cognitive load. That limit is what later became the AI Quality Review work.',
      ],
    },
    {
      id: 'pivot',
      nav: 'Pivot',
      label: '02 / Beta Scope',
      title: 'Prototype wide, ship narrow.',
      paragraphs: [
        'I prototyped a broad editor quickly, then narrowed what testers saw: import a PowerPoint or Keynote file, see a faithful conversion, get a review you can act on, edit lightly, and export. The wide editor, interactive pieces, and generated slides stayed in the prototype. The beta was the review.',
      ],
      stages: [
        { title: 'Import', detail: 'A PowerPoint or Keynote file comes in as the starting point.' },
        {
          title: 'One document',
          detail: 'Import, the on-screen review, and export all share the same source.',
        },
        { title: 'Review', detail: 'Feedback can sit on the slide, before anyone records it.' },
        {
          title: 'Export',
          detail: 'The file can leave again, including a path back toward a native deck.',
        },
      ],
      items: [
        {
          title: 'Prototype — A wide editor',
          body: 'Interactive pieces, generated slides, Markdown drafts, and a large set of controls. I used that breadth to learn what was possible, not as the surface the beta asked people to use.',
        },
        {
          title: 'Beta — Review, then a light edit',
          body: 'Standards review and a smaller set of edits. Testers found the import and export valuable on their own, which I had not treated as the product.',
        },
      ],
      takeaway: 'Prototype scope on the left. Beta scope on the right.',
    },
    {
      id: 'prototype',
      nav: 'Prototype',
      label: '03 / Prototype Editor',
      title: 'What the broad editor looked like.',
      paragraphs: [
        'The prototype editor could begin from a template, a PowerPoint upload, or an AI-generated deck. Inside a deck, a copilot could rewrite a selected element, a slide, or the whole file. That breadth taught me what was possible. It was not what the beta asked people to use.',
        'The screens below are from that wider product. The beta kept the import, the review, and a lighter edit.',
      ],
      media: [
        {
          id: 'plottr-new-project',
          label: 'New project',
          src: '/images/v2/plottr/new-project.png',
          alt: 'Presentation Generation new project screen with options to browse templates, upload a PowerPoint file, or start with AI',
          caption:
            'Template, upload, or generate. The empty deck is the starting point of the prototype editor.',
          aspect: '16 / 10',
        },
        {
          id: 'plottr-ai-copilot',
          label: 'AI Copilot',
          src: '/images/v2/plottr/ai-copilot.png',
          alt: 'Presentation Generation editor with an AI Copilot asking to summarize a selected text block on a course summary slide',
          caption:
            'Conversational edits on a selected element. Generated and assisted slides lived in the prototype, not the beta.',
          aspect: '16 / 10',
        },
      ],
    },
    {
      id: 'pipeline',
      nav: 'Pipeline',
      label: '04 / Document Pipeline',
      title: 'One path from deck to deck.',
      paragraphs: [
        'Presentation Generation used the same pipeline idea as the earlier presentation-builder story: bring a deck in, normalize it into one document, review against standards, and export again. The schema snippet in the diagram is illustrative. I left internal field mapping off this page.',
      ],
      media: [
        {
          id: 'plottr-workflow',
          label: 'Pipeline',
          src: '/images/case-studies/presentation-builder/workflow-diagram.png',
          alt: 'Sanitized workflow diagram from presentation input through structured document, validation, and export',
          caption:
            'Sanitized pipeline diagram. Schema fields shown are illustrative, not an internal inventory.',
          aspect: '16 / 10',
        },
      ],
    },
    {
      id: 'control',
      nav: 'Control',
      label: '05 / Selection-Based Controls',
      title: 'Review before recording.',
      paragraphs: [
        'The layout I kept was a slide list, the active slide, and a panel for the properties and the feedback that belonged to the selection. Review happened before recording. Approved fonts were the only ones on offer; other controls stayed hidden until something was selected.',
        'The product moved more than once: a broad editor, then a narrower beta, then an unfinished tie into the centralized standards review, with a fuller editor still later. A closer connection to Video Review was a direction, not a shipped feature. Odd editor behavior got simpler as the beta dropped tools that created more maintenance than clarity.',
        'I directed the document model, the interface, and what the beta would leave out. AI assisted the research and the implementation. The release did not match the original idea of a full editor, and that was the right narrowing.',
      ],
    },
    {
      id: 'outcome',
      nav: 'Results',
      label: '06 / Results',
      title: 'Import, review, and export earned their place.',
      paragraphs: [
        'Presentation Generation moved through staging into a published release with internal testers and a small number of external users, then continued gathering feedback. It was not as far along as Video Review. I have no business metric I can show.',
      ],
      takeaway:
        'What I would keep is the willingness to follow the value that appeared, even when it was the conversion rather than the editor, and to admit that visual generation alone could not guarantee a lesson.',
    },
  ],
}