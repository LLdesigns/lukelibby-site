import type { CSSProperties } from 'react'
import { withBasePath } from '../../../utils/basePath'

type CaseStudyMediaProps = {
  id: string
  label: string
  aspect: string
  src?: string
  alt?: string
  caption?: string
  className?: string
  size?: 'phone'
}

/**
 * Case-study media slot: shows a real image when `src` is set,
 * otherwise a labeled placeholder that is easy to swap later.
 */
export function CaseStudyMedia({
  id,
  label,
  aspect,
  src,
  alt,
  caption,
  className,
  size,
}: CaseStudyMediaProps) {
  const style = { '--vk-media-aspect': aspect } as CSSProperties
  const classes = ['vk-media', size === 'phone' ? 'vk-media--phone' : null, className]
    .filter(Boolean)
    .join(' ')

  return (
    <figure className={classes} data-case-media={id} style={style}>
      <div className="vk-media__frame">
        {src ? (
          <img src={withBasePath(src)} alt={alt ?? label} loading="lazy" decoding="async" />
        ) : (
          <div className="vk-media__placeholder" role="img" aria-label={`Placeholder: ${label}`}>
            <span className="vk-media__placeholder-label">[IMAGE: {label}]</span>
          </div>
        )}
      </div>
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  )
}
