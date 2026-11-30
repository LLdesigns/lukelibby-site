import type { VkEditorialCaseStudy } from './vkCaseStudyTypes'

export const labsCaseStudy: VkEditorialCaseStudy = {
  slug: 'ai-lab-production',
  title: 'AI-Assisted Lab Production',
  crumb: 'Lab Production',
  description:
    'An AI-assisted hands-on lab production workflow that speeds drafting while keeping code checks, instructional judgment, and final approval with a person.',
  next: { label: 'Play It Pro', href: '/work/play-it-pro' },
  hero: {
    eyebrow: 'Labs',
    title: 'AI-Assisted Lab Production',
    lede: 'Faster drafts, with the same gates a lab had to pass before.',
    intro:
      'I led the discovery and built the production workflow. The question was whether AI could sit inside lab production and still leave instructional design, code accuracy, and publishing standards intact.',
    meta: [
      { label: 'Status', value: 'Production workflow · Published · Anonymized' },
      {
        label: 'Focus',
        value: 'Learning Design, Workflow Design, AI-Assisted Production, Project Lead',
      },
    ],
  },
  sections: [
    {
      id: 'process',
      nav: 'Process',
      label: '01 / Process',
      title: 'Start with the hard question.',
      paragraphs: [
        'Faster text generation was not the goal. I needed a workflow that still held up to instructional design, code checks, and publishing standards.',
      ],
      items: [
        {
          title: 'Map the production system',
          body: 'I mapped brief to draft, technical review, instructional review, validation, and publication: where work was repetitive, where judgment mattered, and where a mistake would ship.',
        },
        {
          title: 'Measure against production frameworks',
          body: 'Lab content was checked against backward-design objectives, competency rubrics, and scaffolded practice, the same standards that helped produce publish-ready labs.',
        },
        {
          title: 'Draw the AI boundary',
          body: 'Drafting, outlining, and early structuring could be assisted. Code validation, instructional judgment, framework checks, and final sign-off stayed human.',
        },
        {
          title: 'Run the workflow end to end',
          body: 'Structured inputs, assisted drafts, human verification, validation, and handoffs, tracked for speed and quality against the existing path.',
        },
        {
          title: 'Measure speed and repeatability',
          body: 'The workflow moved faster without skipping review, and it held up across topics and formats, not only on a single pass.',
        },
      ],
    },
    {
      id: 'before-after',
      nav: 'Before / after',
      label: '02 / Before and After',
      title: 'What changed in the path.',
      paragraphs: [
        'Before, authoring was mostly manual. Instructional drift, code risk, and slow review loops all fed the same production bottleneck.',
        'After, the path ran learning brief → assisted draft → instructional review → code validation → production-ready lab, with human checkpoints still in the loop.',
      ],
      compare: {
        left: {
          id: 'labs-before',
          label: 'Before',
          src: '/images/case-studies/hands-on-ai-flow/manual_production_strain.png',
          alt: 'Diagram of manual lab production strain leading to a production bottleneck',
          caption: 'Authoring, drift, code risk, and slow review feeding the same bottleneck.',
          aspect: '16 / 10',
        },
        right: {
          id: 'labs-after',
          label: 'After',
          src: '/images/case-studies/hands-on-ai-flow/structured_lab_pipeline.png',
          alt: 'Diagram of a structured AI-assisted lab pipeline from brief to production-ready lab',
          caption: 'Brief → assisted draft → instructional review → code validation → ready lab.',
          aspect: '16 / 10',
        },
      },
    },
    {
      id: 'workflow',
      nav: 'Workflow',
      label: '03 / Production Workflow',
      title: 'End to end, not “write faster.”',
      paragraphs: [
        'The easy version of the project was “use AI to write labs faster.” The version I tested was end to end: define the objective, assist the scaffold, assemble the draft, then human review, validation, and publish. The diagram is sanitized. It does not show prompts, internal tools, or lab content.',
      ],
      media: [
        {
          id: 'labs-workflow',
          label: 'Workflow',
          src: '/images/case-studies/hands-on-ai-flow/aidiaflow.png',
          alt: 'Sanitized workflow diagram for AI-assisted hands-on lab production from objectives through human review to publication',
          caption: 'Sanitized overview of the production workflow.',
          aspect: '16 / 10',
        },
      ],
    },
    {
      id: 'gates',
      nav: 'Gates',
      label: '04 / Human Review Gates',
      title: 'Where judgment stays human.',
      paragraphs: [
        'The checkpoints spell out what still has to be true: objective alignment, step clarity, code accuracy, and production standards. That boundary map was the product decision—AI can draft and structure, but a person still owns whether the lab is accurate and whether it teaches.',
      ],
      compare: {
        left: {
          id: 'labs-checkpoints',
          label: 'Checkpoints',
          src: '/images/case-studies/hands-on-ai-flow/review_checkpoint_map.png',
          alt: 'Review checkpoint map for objective alignment, step clarity, code accuracy, and production standards',
          caption: 'The same kinds of gates a publish-ready lab already had to pass.',
          aspect: '16 / 10',
        },
        right: {
          id: 'labs-boundary',
          label: 'Boundary',
          src: '/images/case-studies/hands-on-ai-flow/ai_boundary_map.png',
          alt: 'Map of where AI drafts a hands-on lab and where a person still owns code checks, instructional judgment, and approval',
          caption: 'Assist the draft and the structure. Leave code, judgment, and sign-off with a person.',
          aspect: '16 / 10',
        },
      },
    },
    {
      id: 'constraints',
      nav: 'Constraints',
      label: '05 / System Constraints',
      title: 'What had to stay true.',
      paragraphs: [
        'Hands-on labs need an objective, a progression, accurate steps, and an environment that will not strand the learner. Production already measured work against backward design, competency, and scaffolded practice. Those checks were why the pipeline existed—not an extra review taped on at the end.',
        'I mapped the path from brief to draft, technical review, instructional review, validation, and publication, and marked where a repeated task could move and where a mistake would ship. The workflow ran across topics and formats, not as a one-off exercise.',
        'I directed the workflow and where the boundary sat. AI assisted the drafting inside that boundary. It did not validate the code, make the instructional call, or sign the lab off. This story stays anonymized: no prompts, internal tooling, or confidential lab content.',
      ],
    },
    {
      id: 'outcome',
      nav: 'Results',
      label: '06 / Results',
      title: 'The draft got faster. The decision to publish did not get delegated.',
      paragraphs: [
        'The workflow moved through staging into published production use and continued gathering feedback. Time to publication dropped by about 60 percent on average, and by as much as 90 percent in some cases, with a person still verifying the lab. That is what this production run showed, not a claim about every later lab. I am not publishing a count of labs here.',
      ],
      metrics: [
        {
          value: '~60%',
          label: 'Average reduction in time to publication (this production run)',
        },
        {
          value: 'Up to ~90%',
          label: 'Reduction in some cases, with human verification still required',
        },
      ],
      takeaway:
        'What I kept is the boundary: assist the draft and the structure, and leave code, instructional judgment, and final approval with a person.',
    },
  ],
}