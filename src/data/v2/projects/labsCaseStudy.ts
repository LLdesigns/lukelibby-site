/** AI-Assisted Lab Production case study. Conceptual visuals only — no internal tooling. */

export const labsCaseStudy = {
  slug: 'ai-lab-production',
  title: 'AI-Assisted Lab Production',
  crumb: 'Lab Production',
  description:
    'How I helped compress hands-on lab production from weeks to days through a human-reviewed, multi-agent AI workflow—without handing publication decisions to the model.',
  next: { label: 'Play It Pro', href: '/work/play-it-pro' },
  hero: {
    eyebrow: 'Pluralsight / AI-Assisted Production',
    title: 'AI-Assisted Lab Production',
    lede: 'From weeks of production to days.',
    paragraphs: [
      'I began experimenting with whether AI could help produce meaningful, technically accurate hands-on learning experiences in a fraction of the existing production time.',
      'After publishing an early Python learning path that received strong learner ratings, I was selected for a cross-functional team exploring a larger challenge: could we reduce a four-to-six-week production process to just three days?',
      "As the team's product designer, I developed a multi-agent workflow connecting instructional research, content development, technical validation, and human review.",
      "We didn't reach three days. We achieved approximately five, then continued refining the workflow through reviewer feedback.",
    ],
    meta: [
      {
        label: 'Role',
        value: 'Technical Content Producer / Product Designer, Cross-Functional Initiative',
      },
      { label: 'Company', value: 'Pluralsight' },
      {
        label: 'Focus',
        value: 'AI Orchestration, Workflow Design, Technical Learning',
      },
      {
        label: 'Responsibilities',
        value:
          'Discovery, Product Design, Agent Orchestration, Prototyping, Technical Validation, Testing, Iteration',
      },
    ],
  },
  challenge: {
    id: 'challenge',
    nav: 'Challenge',
    label: '01 / The Challenge',
    title: 'Could we produce a meaningful lab in three days?',
    paragraphs: [
      'Traditional hands-on lab production involved several dependent stages: technical environment setup, instructional writing, exercise development, validation tests, quality assurance, and publication.',
      'Completing that process typically required four to six weeks.',
      'The challenge was to explore whether AI could compress the production cycle without compromising the instructional or technical quality of the finished experience.',
      "The goal wasn't simply to generate content faster. A successful lab still needed to teach a meaningful skill, function inside its technical environment, and accurately validate learner progress.",
    ],
    comparison: [
      {
        label: 'Before',
        value: '4–6 weeks',
        detail: 'Traditional production cycle',
        tone: 'before' as const,
      },
      {
        label: 'Target',
        value: '3 days',
        detail: 'Experimental production goal',
        tone: 'target' as const,
      },
      {
        label: 'Achieved',
        value: '~5 days',
        detail: 'AI-assisted production turnaround',
        tone: 'achieved' as const,
      },
    ],
  },
  experiment: {
    id: 'experiment',
    nav: 'Experimentation',
    label: '02 / Early Experimentation',
    title: 'A Python learning path showed what might be possible.',
    paragraphs: [
      'I began experimenting with AI-assisted technical content development before the broader cross-functional initiative.',
      'One early result was a beginner Python learning path designed to introduce foundational programming concepts through hands-on exercises.',
      'The learning path was published and received strong learner ratings, providing an encouraging signal that AI-assisted development could contribute to meaningful educational experiences.',
      'That early exploration helped establish the opportunity for further investigation.',
    ],
    tests: [
      {
        title: 'Could AI assist instructional development?',
        body: 'Generate coherent learning experiences from defined objectives.',
      },
      {
        title: 'Could the content function technically?',
        body: 'Produce exercises, code, and validation logic that worked in the lab environment.',
      },
      {
        title: 'Could quality be maintained?',
        body: 'Create experiences that remained useful after technical and human review.',
      },
    ],
  },
  workflow: {
    id: 'workflow',
    nav: 'Workflow',
    label: '03 / Defining the Workflow',
    title: 'Start with the learning objective, not the generated content.',
    paragraphs: [
      'Before building a lab, I researched the subject and examined what learners needed to understand before attempting the exercise.',
      'I identified prerequisite knowledge, explored the appropriate depth of instruction, and established what successful completion should demonstrate.',
      "I used instructional frameworks, including Bloom's Taxonomy and Webb's Depth of Knowledge, to reason about the depth, sequence, and type of learning activity.",
      'These requirements helped establish the constraints that guided AI-assisted development.',
    ],
    considerations: [
      {
        title: 'Prerequisites',
        body: 'What knowledge or skills does the learner need first?',
      },
      {
        title: 'Instructional depth',
        body: 'How deeply should the subject be taught?',
      },
      {
        title: 'Learning activity',
        body: 'What should the learner actually do to develop or demonstrate understanding?',
      },
      {
        title: 'Success criteria',
        body: 'What evidence would demonstrate that the intended objective had been achieved?',
      },
    ],
    highlight:
      'The learning objective established the requirements. AI helped develop the experience within them.',
  },
  orchestration: {
    id: 'orchestration',
    nav: 'Orchestration',
    label: '04 / Multi-Agent Orchestration',
    title: 'Designing agents that build on one another.',
    paragraphs: [
      'My initial orchestration experiments focused on understanding what each agent produced and what information subsequent agents actually needed.',
      'I structured the process into specialized stages, each responsible for a portion of lab development.',
      'Rather than repeatedly passing the entire project into every interaction, each stage received relevant context and constraints established by previous work.',
      'This helped preserve instructional intent while keeping individual tasks focused and their outputs easier to inspect.',
    ],
    stages: [
      {
        title: '01 / Research & Requirements',
        body: 'Subject research, prerequisites, instructional depth, and learning objectives.',
      },
      {
        title: '02 / Instructional Structure',
        body: 'Lab scenario, sequence, activities, and expected learning outcomes.',
      },
      {
        title: '03 / Content & Technical Development',
        body: 'Instructions, supporting materials, executable code, and environment requirements.',
      },
      {
        title: '04 / Validation Development',
        body: 'Expected solutions, assessment logic, and validation requirements.',
      },
      {
        title: '05 / Technical Verification',
        body: 'Execute the lab, inspect failures, and determine whether it meets the established requirements.',
      },
      {
        title: '06 / Human Review',
        body: 'SME and reviewer assessment before publication.',
      },
    ],
    rationale: [
      'Separating responsibilities made it easier to inspect individual outputs, identify where problems originated, and improve specific parts of the workflow.',
      "The purpose of orchestration wasn't simply to automate more steps. It was to maintain continuity and quality as work passed between specialized tasks.",
    ],
  },
  testing: {
    id: 'testing',
    nav: 'Testing',
    label: '05 / Testing & Iteration',
    title: 'Review improved the labs and the system producing them.',
    paragraphs: [
      'Each lab underwent human review before publication.',
      'We evaluated instructional quality, technical accuracy, environment behavior, and validation logic.',
      'Interviews with users and reviewers informed changes to the learning experiences and the production workflow.',
      'When a reviewer identified an issue, we corrected the affected lab. We also updated the relevant agent instructions, validation prompts, or system constraints to reduce the likelihood of the same problem recurring.',
      'This created two connected improvement processes: refining individual labs and refining the workflow responsible for producing them.',
    ],
    loops: [
      {
        title: 'Lab improvement',
        steps: ['Review finding', 'Correct issue', 'Retest lab'],
      },
      {
        title: 'System improvement',
        steps: [
          'Review finding',
          'Identify failure pattern',
          'Update agent or validation',
          'Improve subsequent outputs',
        ],
      },
    ],
    why: 'The objective was not merely to publish individual labs. It was to develop a repeatable production approach that could improve as new problems were discovered.',
    evidence: [
      'User interviews',
      'Reviewer feedback',
      'Technical testing',
      'Human quality review',
      'Revisions and republication',
    ],
  },
  outcome: {
    id: 'outcome',
    nav: 'Outcome',
    label: '06 / The Outcome',
    title: 'Five days instead of four to six weeks.',
    paragraphs: [
      'The initiative set an ambitious target of producing a meaningful hands-on lab within three days.',
      'We did not meet that target. We achieved an approximately five-day production turnaround while retaining technical validation and human review.',
      'The work continued beyond the initial experiment. I created and generated more than 60 hands-on technical learning experiences across Python, SQL, R, and Jupyter Notebook.',
      'The project demonstrated how AI-assisted orchestration could compress technical content production while preserving the review process needed to maintain quality.',
    ],
    metrics: [
      { value: '~5 days', label: 'Achieved production turnaround' },
      { value: '4–6 weeks', label: 'Previous production cycle' },
      { value: '60+', label: 'Hands-on learning experiences produced' },
    ],
    comparison: '4–6 weeks → ~5 days',
    quality:
      'Quality remained a core success criterion throughout the initiative, supported by technical testing, human review, learner feedback, and iterative corrections.',
  },
  reflection: {
    id: 'reflection',
    nav: 'Reflection',
    label: '07 / Reflection',
    title: 'Improving the workflow meant improving the feedback loop.',
    paragraphs: [
      'This project reinforced that AI-assisted production works best when the process surrounding the model is deliberately designed.',
      'The most important decisions involved establishing instructional requirements, separating specialized responsibilities, controlling how context moved between stages, and validating the outputs.',
      'Human feedback was particularly valuable because it revealed weaknesses in both the individual learning experience and the orchestration itself.',
      'Looking back, I would formalize more of the evaluation process earlier, measuring recurring failure types, rework, validation reliability, and production time across a larger sample.',
      'That would provide a stronger understanding of which improvements delivered the greatest value.',
    ],
    takeaway:
      "The breakthrough wasn't generating a lab with AI. It was designing a process that could repeatedly turn AI-assisted work into publishable learning experiences.",
  },
}
