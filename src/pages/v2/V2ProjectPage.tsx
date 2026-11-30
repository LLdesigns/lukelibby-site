import { Link, useParams } from 'react-router-dom'
import { DocumentHead } from '../../components/DocumentHead'
import { AiContentQualityCaseStudy } from '../../components/v2/project/AiContentQualityCaseStudy'
import { LabsCaseStudy } from '../../components/v2/project/LabsCaseStudy'
import { ProjectPage } from '../../components/v2/project/ProjectPage'
import { SlideKitCaseStudy } from '../../components/v2/project/SlideKitCaseStudy'
import { VideoKitCaseStudy } from '../../components/v2/project/VideoKitCaseStudy'
import { VkEditorialCaseStudy } from '../../components/v2/project/VkEditorialCaseStudy'
import { getV2Project } from '../../data/v2/projects'
import { aiContentQualityCaseStudy } from '../../data/v2/projects/aiContentQualityCaseStudy'
import { labsCaseStudy } from '../../data/v2/projects/labsCaseStudy'
import { ovrmapsCaseStudy } from '../../data/v2/projects/ovrmapsCaseStudy'
import { playitproCaseStudy } from '../../data/v2/projects/playitproCaseStudy'
import { plottrCaseStudy } from '../../data/v2/projects/plottrCaseStudy'
import { slidekitCaseStudy } from '../../data/v2/projects/slidekitCaseStudy'
import { videokitCaseStudy } from '../../data/v2/projects/videokitCaseStudy'
import { wyldtracksCaseStudy } from '../../data/v2/projects/wyldtracksCaseStudy'
import '../../styles/v2-project.css'

const editorialStudies = {
  'presentation-generation': plottrCaseStudy,
  ovrmaps: ovrmapsCaseStudy,
  wyldtracks: wyldtracksCaseStudy,
  'play-it-pro': playitproCaseStudy,
} as const

export function V2ProjectPage() {
  const { slug } = useParams()
  const project = getV2Project(slug)

  if (!project) {
    return (
      <main className="vp vp-missing">
        <DocumentHead title="Project" description="This project page is not published yet." noindex />
        <p>This project page is not published yet.</p>
        <Link to="/">Back to all work</Link>
      </main>
    )
  }

  if (slug === 'video-review') {
    return (
      <>
        <DocumentHead
          title={videokitCaseStudy.title}
          description={videokitCaseStudy.description}
          pathname={`/work/${videokitCaseStudy.slug}`}
          type="article"
        />
        <VideoKitCaseStudy />
      </>
    )
  }

  if (slug === 'presentation-toolset') {
    return (
      <>
        <DocumentHead
          title={slidekitCaseStudy.title}
          description={slidekitCaseStudy.description}
          pathname={`/work/${slidekitCaseStudy.slug}`}
          type="article"
        />
        <SlideKitCaseStudy />
      </>
    )
  }

  if (slug === 'ai-quality-review') {
    return (
      <>
        <DocumentHead
          title={aiContentQualityCaseStudy.title}
          description={aiContentQualityCaseStudy.description}
          pathname={`/work/${aiContentQualityCaseStudy.slug}`}
          type="article"
        />
        <AiContentQualityCaseStudy />
      </>
    )
  }

  if (slug === 'ai-lab-production') {
    return (
      <>
        <DocumentHead
          title={labsCaseStudy.title}
          description={labsCaseStudy.description}
          pathname={`/work/${labsCaseStudy.slug}`}
          type="article"
        />
        <LabsCaseStudy />
      </>
    )
  }

  if (slug && slug in editorialStudies) {
    const study = editorialStudies[slug as keyof typeof editorialStudies]
    return (
      <>
        <DocumentHead
          title={study.title}
          description={study.description}
          pathname={`/work/${study.slug}`}
          type="article"
        />
        <VkEditorialCaseStudy study={study} rootClass={`vk vk-${study.slug}`} />
      </>
    )
  }

  return (
    <>
      <DocumentHead
        title={project.title}
        description={project.description}
        pathname={`/work/${project.slug}`}
        imagePath={project.hero.image}
        type="article"
        noindex={project.published === false}
      />
      <ProjectPage project={project} />
    </>
  )
}
