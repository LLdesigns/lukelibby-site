import type { HTMLAttributes, ReactNode } from 'react'

type V3AccentShapesVariant = 'hero' | 'rail' | 'footer'

type V3AccentShapesProps = {
  variant?: V3AccentShapesVariant
  className?: string
  children?: ReactNode
  as?: 'div' | 'footer' | 'span'
} & Omit<HTMLAttributes<HTMLElement>, 'className' | 'children'>

/** Host for subtle orange/cyan/green geometry. Shapes are aria-hidden. */
export function V3AccentShapes({
  variant = 'hero',
  className,
  children,
  as: Tag = 'div',
  ...rest
}: V3AccentShapesProps) {
  const fieldClass = ['v3-shape-field', `v3-shape-field--${variant}`, className]
    .filter(Boolean)
    .join(' ')

  return (
    <Tag className={fieldClass} {...rest}>
      <span className="v3-shape v3-shape--orange-arc" aria-hidden="true" />
      <span className="v3-shape v3-shape--cyan-dot" aria-hidden="true" />
      <span className="v3-shape v3-shape--green-bar" aria-hidden="true" />
      {children}
    </Tag>
  )
}
