import type { HoneycombArt } from '../../data/v2/honeycomb'
import { withBasePath } from '../../utils/basePath'

/** Stand-in artwork for featured tiles — abstract geometric compositions, not product UI. */
export function HoneycombArt({ kind }: { kind: HoneycombArt }) {
  if (kind === 'luma') {
    return (
      <AbstractArt
        className="v2-honeycomb__art--luma"
        src="/images/v3/abstract/ai-quality-review.jpg"
      />
    )
  }
  if (kind === 'video' || kind === 'video-web') {
    return (
      <AbstractArt
        className={`v2-honeycomb__art--video${kind === 'video-web' ? ' v2-honeycomb__art--web' : ''}`}
        src="/images/v3/abstract/videokit.jpg"
      />
    )
  }
  if (kind === 'slides') {
    return <AbstractArt className="v2-honeycomb__art--slides" src="/images/v3/abstract/slidekit.jpg" />
  }
  if (kind === 'plottr') {
    return <AbstractArt className="v2-honeycomb__art--plottr" src="/images/v3/abstract/plottr.jpg" />
  }
  if (kind === 'lab') return <LabArt />
  return <PlayArt />
}

function AbstractArt({ className, src }: { className: string; src: string }) {
  return (
    <div className={`v2-honeycomb__art ${className}`} aria-hidden="true">
      <img src={withBasePath(src)} alt="" />
    </div>
  )
}

function LabArt() {
  return (
    <AbstractArt
      className="v2-honeycomb__art--lab"
      src="/images/v3/abstract/ai-lab-production.jpg"
    />
  )
}

function PlayArt() {
  return (
    <AbstractArt className="v2-honeycomb__art--play" src="/images/v3/abstract/play-it-pro.jpg" />
  )
}
