import type { VkEditorialCaseStudy } from './vkCaseStudyTypes'

export const playitproCaseStudy: VkEditorialCaseStudy = {
  slug: 'play-it-pro',
  title: 'Play It Pro',
  crumb: 'Play It Pro',
  description:
    'A music education platform for teachers, students, and tutorial authors: structured lessons, learning paths, and a curated tutorial library.',
  next: { label: 'Video Review', href: '/work/video-review' },
  hero: {
    eyebrow: 'Independent product',
    title: 'Play It Pro',
    lede: 'Structured Music Lessons',
    intro:
      'I founded, designed, and built Play It Pro as a live platform. It connects structured tutorial authoring with teacher studio tools and a student practice path, so lessons are not scattered across videos, texts, and memory.',
    meta: [
      { label: 'Status', value: 'Published' },
      { label: 'Stack', value: 'React, TypeScript, Supabase' },
      {
        label: 'Focus',
        value: 'EdTech, Music Education, Product Design, Independent Development, Project Lead',
      },
    ],
  },
  sections: [
    {
      id: 'problem',
      nav: 'Problem',
      label: '01 / The Problem',
      title: 'Lessons scattered across tools.',
      paragraphs: [
        'Online music education is crowded. Strong musicians still get buried inside platforms built around algorithms, entertainment, and thumbnails. At the same time, in-person teachers keep lessons, assignments, practice goals, videos, schedules, and communication in different places.',
        'Play It Pro sits between those needs: help approved musicians produce structured tutorial content, and give teachers tools to assign that content into real learning paths for their students.',
        'I was not trying to build another video library. The platform needed objectives, reusable blocks, teacher assignment, and a practice path students could actually follow between lessons.',
      ],
    },
    {
      id: 'lesson-builder',
      nav: 'Builder',
      label: '02 / Lesson Builder',
      title: 'Teaching online is more than upload.',
      paragraphs: [
        'A musician can play well and still struggle to teach online. Play It Pro needed more than an upload button. The lesson builder is where an author or teacher defines the goal, stacks the blocks in order, and keeps practice tasks attached to the same lesson.',
      ],
      media: [
        {
          id: 'playitpro-workspace',
          label: 'Lesson builder',
          src: '/images/playitpro/workspace-layout.png',
          alt: 'Play It Pro lesson builder with block outline, stack canvas, and lesson goal inspector',
          caption: 'Lesson builder captured from the live product components.',
          aspect: '16 / 10',
        },
      ],
    },
    {
      id: 'layouts',
      nav: 'Layouts',
      label: '03 / Lesson Layouts',
      title: 'Stack and bento.',
      paragraphs: [
        'Music instruction is not one type of content. A lesson might need explanation, video, tempo targets, checklists, audio, or student-specific notes. The block planner supports that without forcing everything into one static page.',
        'Stack keeps the practice path linear. Bento opens a denser layout when the teacher wants related blocks side by side. These frames are captured from the product’s help-capture showcase of the real builder components.',
      ],
      compare: {
        left: {
          id: 'playitpro-stack',
          label: 'Stack',
          src: '/images/playitpro/stack-layout.png',
          alt: 'Stack layout lesson canvas with text, video, tempo, and checklist blocks',
          caption: 'Blocks in the order a student should work through them.',
          aspect: '16 / 10',
        },
        right: {
          id: 'playitpro-bento',
          label: 'Bento',
          src: '/images/playitpro/bento-layout.png',
          alt: 'Bento grid layout showing flexible block-based lesson structure',
          caption: 'A denser board when related blocks belong together.',
          aspect: '16 / 10',
        },
      },
    },
    {
      id: 'student-path',
      nav: 'Student path',
      label: '04 / Student Practice Path',
      title: 'An assignment students can follow.',
      paragraphs: [
        'The student portal turns an assignment into something actionable: the goal, the order of work, what to watch, what tempo to hit, and what to check off before the next lesson. Younger students especially should never wonder what they were supposed to practice after they left.',
        'The same blocks the teacher built show up as numbered steps. Text sets what to listen for. Video carries the demo. Tempo build gives a start and a goal so practice is not guesswork. Practice tasks close the loop: play, watch, record.',
      ],
      media: [
        {
          id: 'playitpro-overview',
          label: 'Overview',
          src: '/images/playitpro/student-overview.png',
          alt: 'Student lesson overview for Rock Groove Basics with practice-task progress, how-to guidance, and practice goal',
          caption: 'Overview: studio, goal, and practice progress before the first block.',
          aspect: '16 / 10',
        },
      ],
      compare: {
        left: {
          id: 'playitpro-step-text',
          label: 'Prep',
          src: '/images/playitpro/student-step-text.png',
          alt: 'Student lesson step 1 text block titled Before you watch',
          caption: 'What to notice before the demo starts.',
          aspect: '9 / 16',
        },
        right: {
          id: 'playitpro-step-video',
          label: 'Demo',
          src: '/images/playitpro/student-step-video.png',
          alt: 'Student lesson step 2 video block for Groove demo with playable thumbnail',
          caption: 'Watch the verse groove, then mark the linked task done.',
          aspect: '9 / 16',
        },
      },
    },
    {
      id: 'system',
      nav: 'System',
      label: '05 / Three Connected Parts',
      title: 'Library, studio, portal.',
      paragraphs: [
        'I owned the product concept and platform model, teacher and student roles, authentication and access, and the core app structure on React, TypeScript, and Supabase.',
        'On the teacher side: lesson planning, learning paths, assignment tools, communication, and scheduling visibility. On the content side: tutorial planning, block-based structure, library organization, objective planning, and AI-assisted planning workflows. On the student side: assigned tutorials, practice tasks, lesson materials, and parent scheduling context.',
      ],
      items: [
        {
          title: 'Library',
          body: 'Approved authors create structured tutorials organized around clear learning objectives, rather than a free-for-all content dump.',
        },
        {
          title: 'Studio',
          body: 'Instructors build learning paths, assign content, communicate with students, and keep scheduling context next to the lesson.',
        },
        {
          title: 'Portal',
          body: 'Students open assigned tutorials, practice tasks, and lesson materials in one guided place.',
        },
      ],
      media: [
        {
          id: 'playitpro-tempo',
          label: 'Tempo',
          src: '/images/playitpro/student-tempo.png',
          alt: 'Student lesson step 3 tempo build from 70 to 100 BPM',
          caption: 'Start at 70. Goal 100. Clean doubles before each bump.',
          aspect: '9 / 16',
        },
        {
          id: 'playitpro-tasks',
          label: 'Checklist',
          src: '/images/playitpro/student-tasks.png',
          alt: 'Student lesson step 4 practice checklist with three weekly tasks',
          caption: 'Three tasks for the week, checked off before the next lesson.',
          aspect: '9 / 16',
        },
      ],
    },
    {
      id: 'outcome',
      nav: 'Results',
      label: '06 / Results',
      title: 'One system for authoring, assigning, and practicing.',
      paragraphs: [
        'Play It Pro is published and gathering feedback as a live platform for in-person teaching, student assignments, scheduling context, and structured tutorial content under one brand.',
      ],
      takeaway:
        'The lasting lesson was that musical ability, in-person teaching, and online educational content are different skills. The deeper layer is planning: define the objective, choose the structure, keep the library coherent, and help instructors produce work students can actually practice.',
    },
  ],
}