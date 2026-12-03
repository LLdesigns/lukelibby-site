import type { CSSProperties, ReactNode } from 'react'

type WireProps = {
  caption?: string
  className?: string
  note?: boolean | string
}

const NOTE =
  "Due to company confidentiality, I can't show the actual product visuals. These are representative illustrations."

function Frame({
  children,
  caption,
  className,
  note = true,
  label,
  aspect = '16 / 10',
}: WireProps & { children: ReactNode; label: string; aspect?: string }) {
  const noteText = note === true ? NOTE : typeof note === 'string' ? note : null

  return (
    <figure
      className={['vk-wire', className].filter(Boolean).join(' ')}
      style={{ '--vk-wire-aspect': aspect } as CSSProperties}
      aria-label={label}
    >
      <div className="vk-wire__frame">{children}</div>
      {caption ? <figcaption>{caption}</figcaption> : null}
      {noteText ? <p className="vk-wire__note">{noteText}</p> : null}
    </figure>
  )
}

/** Hero — presentation canvas with supporting creation tools. */
export function SkWireHero({ caption, className }: WireProps) {
  return (
    <Frame label="Abstract presentation creation workspace" caption={caption} className={className}>
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="24" y="28" width="592" height="344" rx="3" />
        <rect className="vk-wire__panel" x="40" y="48" width="360" height="240" rx="3" />
        <rect className="vk-wire__fill-green" x="60" y="68" width="120" height="12" rx="2" />
        <rect className="vk-wire__line" x="60" y="100" width="280" height="8" rx="1" />
        <rect className="vk-wire__line" x="60" y="120" width="240" height="8" rx="1" />
        <rect className="vk-wire__accent-cyan" x="60" y="160" width="100" height="72" rx="3" />
        <rect className="vk-wire__accent-orange" x="180" y="160" width="100" height="72" rx="3" />
        <rect className="vk-wire__panel" x="300" y="160" width="80" height="72" rx="3" />
        <text className="vk-wire__label" x="220" y="312" textAnchor="middle">
          Presentation canvas
        </text>

        <rect className="vk-wire__panel" x="420" y="48" width="180" height="304" rx="3" />
        <rect className="vk-wire__fill-orange" x="436" y="64" width="48" height="8" rx="2" />
        <rect className="vk-wire__chip" x="436" y="88" width="148" height="36" rx="3" />
        <rect className="vk-wire__chip" x="436" y="132" width="148" height="36" rx="3" />
        <rect className="vk-wire__chip vk-wire__chip--accent" x="436" y="176" width="148" height="36" rx="3" />
        <rect className="vk-wire__line" x="436" y="232" width="100" height="6" rx="1" />
        <rect className="vk-wire__line" x="436" y="250" width="120" height="6" rx="1" />
        <rect className="vk-wire__fill-cyan" x="436" y="280" width="148" height="40" rx="3" />
        <text className="vk-wire__label" x="510" y="348" textAnchor="middle">
          Tools · assets
        </text>
      </svg>
    </Frame>
  )
}

/** Problem — friction around slide creation. */
export function SkWireFriction({ caption, className }: WireProps) {
  return (
    <Frame
      label="Presentation creation responsibilities"
      caption={caption}
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 840 360" role="img" aria-hidden="true">
        {[
          { t: 'Organize', x: 40 },
          { t: 'Layout', x: 190 },
          { t: 'Assets', x: 340 },
          { t: 'Standards', x: 490 },
          { t: 'Rework', x: 640 },
        ].map((step, i) => (
          <g
            key={step.t}
            className="vk-wire__anim"
            style={{ '--wire-step': i } as CSSProperties}
          >
            <rect
              className={i === 4 ? 'vk-wire__accent-orange' : 'vk-wire__panel'}
              x={step.x}
              y="120"
              width="120"
              height="80"
              rx="3"
            />
            <text className="vk-wire__label-strong" x={step.x + 60} y="166" textAnchor="middle">
              {step.t}
            </text>
            {i < 4 ? (
              <path
                className="vk-wire__stroke-orange sk-wire-friction__link"
                d={`M${step.x + 128} 160 H${step.x + 142}`}
              />
            ) : null}
          </g>
        ))}
        <text
          className="vk-wire__label vk-wire__anim"
          style={{ '--wire-step': 5 } as CSSProperties}
          x="420"
          y="260"
          textAnchor="middle"
        >
          Work surrounding every presentation before production review
        </text>
      </svg>
    </Frame>
  )
}

/** Discovery — 70% PowerPoint finding. */
export function SkWireSeventy({
  value,
  label,
  caption,
  className,
}: WireProps & { value: string; label: string }) {
  return (
    <Frame
      label="Discovery finding: PowerPoint usage"
      caption={caption}
      className={className}
      note={false}
      aspect="16 / 9"
    >
      <svg viewBox="0 0 640 360" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="40" y="40" width="560" height="280" rx="3" />
        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <text className="vk-wire__metric" x="80" y="160">
            {value}
          </text>
          <text className="vk-wire__label-strong" x="80" y="200">
            {label}
          </text>
        </g>
        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <rect className="vk-wire__panel" x="320" y="100" width="240" height="28" rx="3" />
          <rect
            className="vk-wire__fill-orange vk-wire__bar"
            style={{ '--wire-step': 1 } as CSSProperties}
            x="320"
            y="100"
            width="168"
            height="28"
            rx="3"
          />
          <text className="vk-wire__label" x="320" y="160">
            PowerPoint
          </text>
        </g>
        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <rect className="vk-wire__panel" x="320" y="180" width="240" height="28" rx="3" />
          <rect
            className="vk-wire__fill-cyan vk-wire__bar"
            style={{ '--wire-step': 2 } as CSSProperties}
            x="320"
            y="180"
            width="72"
            height="28"
            rx="3"
          />
          <text className="vk-wire__label" x="320" y="240">
            Other tools
          </text>
        </g>
      </svg>
    </Frame>
  )
}

/** Strategy — integrate into existing workflow. */
export function SkWireStrategy({ caption, className }: WireProps) {
  return (
    <Frame label="Integrate into existing creation workflow" caption={caption} className={className}>
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__panel" x="40" y="120" width="200" height="140" rx="3" />
        <text className="vk-wire__label-strong" x="140" y="190" textAnchor="middle">
          Existing
        </text>
        <text className="vk-wire__label" x="140" y="214" textAnchor="middle">
          PowerPoint workflow
        </text>

        <path className="vk-wire__stroke-orange" d="M250 190 H310" />
        <polygon className="vk-wire__fill-orange" points="310,184 322,190 310,196" />

        <rect className="vk-wire__accent-cyan" x="330" y="100" width="250" height="180" rx="3" />
        <circle className="vk-wire__fill-green" cx="455" cy="160" r="22" />
        <rect className="vk-wire__surface" x="400" y="200" width="110" height="10" rx="2" />
        <rect className="vk-wire__surface" x="415" y="222" width="80" height="10" rx="2" />
        <text className="vk-wire__label-strong" x="455" y="310" textAnchor="middle">
          Presentation Toolset in the workflow
        </text>
        <text className="vk-wire__label" x="320" y="350" textAnchor="middle">
          Integration — not replacement
        </text>
      </svg>
    </Frame>
  )
}

/** First solution — creation wiregraph. */
export function SkWireAuthoring({ caption, className }: WireProps) {
  return (
    <Frame label="Abstract creation experience" caption={caption} className={className} aspect="16 / 9">
      <svg viewBox="0 0 720 405" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="20" y="20" width="680" height="365" rx="3" />
        <rect className="vk-wire__panel" x="36" y="40" width="360" height="260" rx="3" />
        <rect className="vk-wire__fill-green" x="56" y="60" width="140" height="14" rx="2" />
        <rect className="vk-wire__line" x="56" y="96" width="300" height="8" rx="1" />
        <rect className="vk-wire__line" x="56" y="118" width="260" height="8" rx="1" />
        <rect className="vk-wire__accent-cyan" x="56" y="160" width="90" height="90" rx="3" />
        <rect className="vk-wire__accent-orange" x="162" y="160" width="90" height="90" rx="3" />
        <rect className="vk-wire__panel" x="268" y="160" width="90" height="90" rx="3" />
        <text className="vk-wire__label" x="216" y="330" textAnchor="middle">
          Canvas
        </text>

        <rect className="vk-wire__panel" x="416" y="40" width="264" height="160" rx="3" />
        <rect className="vk-wire__fill-orange" x="432" y="56" width="48" height="8" rx="2" />
        <rect className="vk-wire__chip" x="432" y="80" width="72" height="56" rx="3" />
        <rect className="vk-wire__chip" x="516" y="80" width="72" height="56" rx="3" />
        <rect className="vk-wire__chip" x="600" y="80" width="60" height="56" rx="3" />
        <rect className="vk-wire__line" x="432" y="156" width="160" height="6" rx="1" />
        <text className="vk-wire__label" x="548" y="220" textAnchor="middle">
          Assets
        </text>

        <rect className="vk-wire__panel" x="416" y="240" width="264" height="125" rx="3" />
        <rect className="vk-wire__fill-cyan" x="432" y="260" width="14" height="14" rx="2" />
        <rect className="vk-wire__line" x="456" y="263" width="160" height="6" rx="1" />
        <rect className="vk-wire__fill-orange" x="432" y="292" width="14" height="14" rx="2" />
        <rect className="vk-wire__line" x="456" y="295" width="140" height="6" rx="1" />
        <rect className="vk-wire__fill-green" x="432" y="324" width="14" height="14" rx="2" />
        <rect className="vk-wire__line" x="456" y="327" width="150" height="6" rx="1" />
        <text className="vk-wire__label" x="548" y="380" textAnchor="middle">
          Quality indicators
        </text>
      </svg>
    </Frame>
  )
}

/** Iteration before/after. */
export function SkWireBefore({ caption, className }: WireProps) {
  return (
    <Frame
      label="Before: fragmented creation work"
      caption={caption}
      className={className}
      note="Conceptual workflow comparison."
    >
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="32" y="32" width="576" height="336" rx="3" />
        {[
          { t: 'Slides', y: 70 },
          { t: 'Find assets', y: 150 },
          { t: 'Check standards', y: 230 },
          { t: 'Fix later', y: 310 },
        ].map((row) => (
          <g key={row.t}>
            <rect className="vk-wire__panel" x="80" y={row.y} width="480" height="48" rx="3" />
            <text className="vk-wire__label-strong" x="320" y={row.y + 30} textAnchor="middle">
              {row.t}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

export function SkWireAfter({ caption, className }: WireProps) {
  return (
    <Frame
      label="After: integrated creation assistance"
      caption={caption}
      className={className}
      note="Conceptual workflow comparison."
    >
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="32" y="32" width="576" height="336" rx="3" />
        <rect className="vk-wire__panel" x="60" y="80" width="300" height="220" rx="3" />
        <rect className="vk-wire__fill-green" x="80" y="100" width="100" height="10" rx="2" />
        <rect className="vk-wire__line" x="80" y="130" width="220" height="8" rx="1" />
        <rect className="vk-wire__accent-cyan" x="80" y="170" width="80" height="80" rx="3" />
        <rect className="vk-wire__accent-orange" x="180" y="170" width="80" height="80" rx="3" />
        <text className="vk-wire__label" x="210" y="330" textAnchor="middle">
          Creating
        </text>

        <rect className="vk-wire__accent-cyan" x="390" y="80" width="180" height="220" rx="3" />
        <rect className="vk-wire__surface" x="410" y="110" width="140" height="28" rx="3" />
        <rect className="vk-wire__surface" x="410" y="156" width="140" height="28" rx="3" />
        <rect className="vk-wire__surface" x="410" y="202" width="140" height="28" rx="3" />
        <text className="vk-wire__label-strong" x="480" y="280" textAnchor="middle">
          Resources
        </text>
        <text className="vk-wire__label" x="480" y="330" textAnchor="middle">
          Guidance in context
        </text>
      </svg>
    </Frame>
  )
}

/** Solution — resulting workflow. */
export function SkWireSolution({ caption, className }: WireProps) {
  return (
    <Frame label="Resulting creation workflow" caption={caption} className={className} aspect="16 / 9">
      <svg viewBox="0 0 720 405" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="20" y="24" width="680" height="356" rx="3" />
        {[
          { t: 'Create', x: 48, c: 'vk-wire__fill-green' },
          { t: 'Reuse', x: 268, c: 'vk-wire__fill-cyan' },
          { t: 'Validate', x: 488, c: 'vk-wire__fill-orange' },
        ].map((step, i) => (
          <g
            key={step.t}
            className="vk-wire__anim"
            style={{ '--wire-step': i } as CSSProperties}
          >
            <circle className={step.c} cx={step.x + 90} cy="120" r="32" />
            <text className="vk-wire__label-strong" x={step.x + 90} y="190" textAnchor="middle">
              {step.t}
            </text>
            {i < 2 ? (
              <path
                className="vk-wire__stroke-orange"
                d={`M${step.x + 132} 120 H${step.x + 210}`}
              />
            ) : null}
          </g>
        ))}
        <rect className="vk-wire__panel" x="80" y="240" width="560" height="100" rx="3" />
        <text className="vk-wire__label-strong" x="360" y="290" textAnchor="middle">
          Creating inside the existing PowerPoint workflow
        </text>
        <text className="vk-wire__label" x="360" y="316" textAnchor="middle">
          Resources and guidance available at the point of creation
        </text>
      </svg>
    </Frame>
  )
}

/** Reflection — Presentation Toolset to Presentation Generation progression. */
export function SkWireEvolution({ caption, className }: WireProps) {
  return (
    <Frame
      label="Product evolution from Presentation Toolset to Presentation Generation exploration"
      caption={caption}
      className={className}
      note="Conceptual progression. Presentation Generation was hosted, not broadly distributed."
      aspect="21 / 9"
    >
      <svg viewBox="0 0 840 360" role="img" aria-hidden="true">
        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect className="vk-wire__panel" x="80" y="110" width="260" height="120" rx="3" />
          <rect className="vk-wire__fill-orange" x="110" y="140" width="40" height="10" rx="2" />
          <text className="vk-wire__label-strong" x="210" y="180" textAnchor="middle">
            Presentation Toolset
          </text>
          <text className="vk-wire__label" x="210" y="204" textAnchor="middle">
            PowerPoint integration
          </text>
        </g>

        <path className="vk-wire__stroke-orange" d="M360 170 H460" />
        <polygon className="vk-wire__fill-orange" points="460,164 472,170 460,176" />

        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <rect className="vk-wire__accent-cyan" x="490" y="110" width="260" height="120" rx="3" />
          <text className="vk-wire__label-strong" x="620" y="180" textAnchor="middle">
            Presentation Generation
          </text>
          <text className="vk-wire__label" x="620" y="204" textAnchor="middle">
            Web-based exploration
          </text>
        </g>
      </svg>
    </Frame>
  )
}
