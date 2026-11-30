/** AI-Assisted Content Quality Review case study. Public title only — no internal product names. */

export const aiContentQualityCaseStudy = {
  slug: 'ai-quality-review',
  title: 'AI-Assisted Content Quality Review',
  description:
    'How I explored instructional quality beyond technical production checks—designing an AI-assisted analysis system that connects learning objectives to delivered evidence for human review.',
  next: { label: 'Video Review', href: '/work/video-review' },
  hero: {
    eyebrow: 'Pluralsight / AI-Assisted Internal Product',
    title: 'AI-Assisted Content Quality Review',
    lede: 'Making instructional quality observable.',
    intro:
      'Technical production standards can help establish whether content is ready to publish. They do not necessarily establish whether the content adequately teaches what it promises. I explored how AI could compare intended learning objectives with delivered instructional content, identify potential gaps, and present evidence that SMEs and reviewers could investigate. The result was a headless analysis system that generated an interactive HTML review experience.',
    meta: [
      { label: 'Role', value: 'Creative Technologist' },
      { label: 'Company', value: 'Pluralsight' },
      {
        label: 'Focus',
        value: 'AI Orchestration, Product Design, Instructional Quality',
      },
      {
        label: 'Responsibilities',
        value:
          'Discovery, Research, Product Strategy, UX/UI, Prototyping, Implementation, Testing, Iteration',
      },
    ],
  },
  problem: {
    id: 'problem',
    nav: 'Problem',
    label: '01 / The Problem',
    title: 'Production quality and instructional quality are different problems.',
    paragraphs: [
      'Educational content passes through multiple stages of production and review. Existing processes could identify technical problems, production defects, and other review issues.',
      'However, determining whether the material adequately supported its intended learning objectives required a different kind of evaluation. An SME might declare an objective such as understanding a particular concept, but the recorded material could mention that concept without clearly explaining or demonstrating it.',
    ],
    question: 'How do we determine whether a course actually teaches what it says it will teach?',
    challenges: [
      {
        title: '01 / Intent',
        body: 'What did the SME intend learners to understand or accomplish?',
      },
      {
        title: '02 / Delivery',
        body: 'What concepts, skills, explanations, and demonstrations appeared in the actual material?',
      },
      {
        title: '03 / Alignment',
        body: 'Did the delivered instruction provide adequate evidence of support for the stated learning objectives?',
      },
    ],
  },
  discovery: {
    id: 'discovery',
    nav: 'Discovery',
    label: '02 / Discovery',
    title: 'Looking beyond what was mentioned.',
    paragraphs: [
      'The initial challenge was not simply extracting information from a transcript. A transcript can reveal which terms appeared in the material, but mentioning a topic is not the same as teaching it.',
      'To meaningfully evaluate instructional content, the system needed to distinguish between different kinds of learning activity—introducing a concept, explaining how something works, demonstrating a procedure, providing an example, comparing related concepts, or supporting practice.',
    ],
    finding: {
      title: 'Content presence is not instructional evidence.',
      body: 'A concept appearing in a transcript does not establish that it was taught adequately. This shifted the problem from content detection toward instructional observation.',
    },
    framing:
      'The work combined existing content-production knowledge, collaboration with content quality stakeholders, workflow analysis, evaluation of instructional requirements, and iterative prototyping.',
  },
  approach: {
    id: 'approach',
    nav: 'Approach',
    label: '03 / Defining the Approach',
    title: 'Observe what happened before deciding what it means.',
    paragraphs: [
      'The system needed to answer several related questions: what the course intended to teach, what knowledge appeared in the delivered material, how that knowledge was taught, which learning objectives the evidence supported, and where additional human review might be valuable.',
      'Rather than treating AI as a single reviewer producing a final grade, I designed an approach that separated observation, evidence validation, and judgment.',
    ],
    principles: [
      {
        title: 'Evidence before conclusions',
        body: 'Important findings should connect to identifiable source material.',
      },
      {
        title: 'Separate observation from judgment',
        body: 'The system should distinguish what was observed from how that evidence is evaluated.',
      },
      {
        title: 'Support human reviewers',
        body: 'AI should help SMEs investigate potential gaps, not replace instructional expertise.',
      },
      {
        title: 'Make uncertainty visible',
        body: 'When evidence is insufficient, the system should communicate that limitation rather than invent certainty.',
      },
    ],
    highlight: 'The goal was not to make AI the reviewer. It was to make better review possible.',
  },
  system: {
    id: 'system',
    nav: 'System design',
    label: '04 / System Design',
    title: 'Breaking one complex question into smaller decisions.',
    paragraphs: [
      'A single AI prompt would have been a tempting starting point. Instructional analysis involved several different reasoning tasks—identifying a concept is not the same as determining whether two references describe the same concept, and recognizing a demonstration is not the same as deciding whether it supports a learning objective.',
      'I structured the system as a sequence of specialized stages, each responsible for a narrower question.',
    ],
    stages: [
      {
        title: '01 / Interpret the source',
        body: 'Identify the course’s declared learning objectives and instructional structure.',
      },
      {
        title: '02 / Observe delivered content',
        body: 'Analyze transcript evidence to identify relevant concepts, skills, procedures, and instructional activity.',
      },
      {
        title: '03 / Resolve relationships',
        body: 'Determine how observed entities connect to the declared course structure.',
      },
      {
        title: '04 / Evaluate support',
        body: 'Assess the relationship between the intended objectives and the available delivery evidence.',
      },
      {
        title: '05 / Prepare human review',
        body: 'Translate validated findings into an understandable SME-facing report.',
      },
    ],
    rationale: [
      'Each reasoning task could be evaluated separately.',
      'Findings could be traced back to source evidence.',
      'Invalid or unsupported claims could be rejected before reaching the review experience.',
    ],
    rationaleClose:
      'This separation was important because AI-generated explanations can sound convincing even when the underlying evidence is weak.',
  },
  trust: {
    id: 'trust',
    nav: 'Trust',
    label: '05 / Designing for Trust',
    title: 'AI could observe. It could not simply invent the verdict.',
    paragraphs: [
      'One of the most important product decisions was defining what the AI system should and should not be trusted to do. Models could propose observations about instructional content, but important conclusions needed additional validation.',
      'The system used structured outputs and deterministic checks to establish boundaries: claims needed valid evidence references, stages had defined responsibilities, unsupported relationships could be rejected, status decisions followed validated rules, and uncertainty remained visible when evidence was incomplete.',
      'Without these controls, an SME could receive confident-looking findings that were difficult to verify—introducing another review problem rather than solving one.',
    ],
    highlight:
      'A useful AI review system needs to explain not only what it found, but why the finding deserves attention.',
  },
  experience: {
    id: 'experience',
    nav: 'Review experience',
    label: '06 / The Review Experience',
    title: 'Turning complex analysis into something an SME could use.',
    paragraphs: [
      'The system operated without a conventional application interface during analysis. After processing the content, it generated an HTML review experience.',
      'SMEs did not need to configure underlying AI stages or interpret raw analysis files. They needed to understand their course, identify areas worth reviewing, and inspect the evidence behind those findings.',
    ],
    facets: [
      {
        title: '01 / Course sequence',
        body: 'A structured view of the course, its modules, clips, and supporting transcript evidence.',
        why: 'SMEs needed to understand findings in the context of the material they created.',
      },
      {
        title: '02 / Learning objective coverage',
        body: 'An overview of how available evidence supported each declared learning objective.',
        why: 'A review should connect findings to instructional intent rather than present unrelated observations.',
      },
      {
        title: '03 / Knowledge relationships',
        body: 'A conceptual map of important subjects, skills, procedures, and their relationships.',
        why: 'Understanding instructional content involves more than a list of keywords.',
      },
      {
        title: '04 / Evidence-linked review signals',
        body: 'Findings that could point reviewers toward specific passages and potential instructional concerns.',
        why: 'SMEs needed enough context to evaluate the finding themselves.',
      },
    ],
    closing:
      'The review experience was designed to make complicated analysis understandable without requiring the SME to understand how the underlying orchestration worked.',
  },
  testing: {
    id: 'testing',
    nav: 'Testing',
    label: '07 / Testing & Iteration',
    title: 'Testing whether the findings were useful.',
    paragraphs: [
      'The system was used by a pilot group of 15 SMEs and the content quality team. This provided an opportunity to evaluate the experience with people involved in creating and reviewing instructional content.',
      'The important questions extended beyond whether the AI could generate a result. They included whether SMEs could understand findings, locate evidence, distinguish potential concerns from confirmed problems, and whether uncertainty was communicated clearly.',
    ],
    themes: [
      {
        title: 'Evidence traceability',
        body: 'Ensure findings can be connected to the source material.',
      },
      {
        title: 'Clear status language',
        body: 'Distinguish strong support, partial support, insufficient evidence, and situations the system cannot assess.',
      },
      {
        title: 'Meaningful uncertainty',
        body: 'Avoid presenting missing evidence as proof that instruction did not occur.',
      },
      {
        title: 'Separation of findings',
        body: 'Keep objective support distinct from advisory quality observations.',
      },
      {
        title: 'Human-centered presentation',
        body: 'Translate complex system output into language and structures SMEs can understand.',
      },
    ],
  },
  outcome: {
    id: 'outcome',
    nav: 'Outcome',
    label: '08 / Outcome',
    title: 'Making instructional review more inspectable.',
    paragraphs: [
      'The project produced an AI-assisted instructional analysis system and an SME-facing HTML review experience. It connected declared learning objectives with delivered transcript evidence, identified instructional relationships, and surfaced findings for human investigation.',
      'The project demonstrated how an AI-assisted review system could organize complex instructional evidence into a more understandable experience. The value was not simply generating more feedback—it was making that feedback more transparent, contextual, and actionable.',
    ],
    highlights: [
      { value: '15', label: 'SMEs involved in the pilot' },
      { value: 'Evidence-linked', label: 'Findings connected to instructional material' },
      { value: 'Human-led', label: 'AI-assisted analysis supporting expert review' },
    ],
  },
  reflection: {
    id: 'reflection',
    nav: 'Reflection',
    label: '09 / Reflection',
    title: 'Designing the boundaries was as important as designing the interface.',
    paragraphs: [
      'This project reinforced that building useful AI experiences requires more than connecting a model to a workflow. The difficult work involved understanding the domain, separating different reasoning tasks, deciding which judgments required deterministic controls, and presenting uncertainty honestly.',
      'I would place greater emphasis on a structured evaluation framework earlier in development—consistently tracking false positives, unsupported findings, reviewer agreement, evidence usefulness, and the time required to investigate findings. Those measures would help distinguish technical capability from actual improvements to the review process.',
    ],
    takeaway:
      'The most important lesson was that trustworthy AI doesn’t remove human judgment. It makes that judgment better informed.',
  },
} as const
