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

/** Hero — learning objective connected to content, evidence, and review. */
export function AqWireHero({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual illustration of an AI-assisted instructional review system"
      caption={caption ?? 'Conceptual illustration of the review system.'}
      className={className}
    >
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="24" y="28" width="592" height="344" rx="3" />

        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect className="vk-wire__fill-green" x="56" y="72" width="140" height="72" rx="3" />
          <text className="vk-wire__label-on-dark" x="126" y="114" textAnchor="middle">
            Objective
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <path
            className="vk-wire__stroke-ink vk-wire__dash"
            d="M196 108 H260"
            fill="none"
          />
          <rect className="vk-wire__panel" x="260" y="56" width="160" height="104" rx="3" />
          <rect className="vk-wire__line" x="276" y="78" width="100" height="6" rx="1" />
          <rect className="vk-wire__line" x="276" y="96" width="128" height="6" rx="1" />
          <rect className="vk-wire__line" x="276" y="114" width="88" height="6" rx="1" />
          <text className="vk-wire__label" x="340" y="148" textAnchor="middle">
            Delivered content
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <path
            className="vk-wire__stroke-cyan"
            d="M340 160 V200"
            fill="none"
          />
          <rect className="vk-wire__accent-cyan" x="260" y="200" width="160" height="64" rx="3" />
          <text className="vk-wire__label-strong" x="340" y="238" textAnchor="middle">
            Evidence
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 3 } as CSSProperties}>
          <path
            className="vk-wire__stroke-orange"
            d="M420 232 H470"
            fill="none"
          />
          <rect className="vk-wire__accent-orange" x="470" y="196" width="130" height="72" rx="3" />
          <text className="vk-wire__label-strong" x="535" y="238" textAnchor="middle">
            Review
          </text>
        </g>

        <text
          className="vk-wire__label vk-wire__anim"
          style={{ '--wire-step': 4 } as CSSProperties}
          x="320"
          y="340"
          textAnchor="middle"
        >
          Intent · delivery · evidence · human review
        </text>
      </svg>
    </Frame>
  )
}

/** Problem — declared vs delivered. */
export function AqWireDeclaredVsDelivered({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual comparison of declared learning objectives and delivered instructional content"
      caption={caption}
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 840 360" role="img" aria-hidden="true">
        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect className="vk-wire__panel" x="40" y="70" width="280" height="200" rx="3" />
          <rect className="vk-wire__fill-green" x="60" y="92" width="72" height="10" rx="2" />
          <text className="vk-wire__label-strong" x="180" y="130" textAnchor="middle">
            Declared objective
          </text>
          <rect className="vk-wire__line" x="70" y="156" width="200" height="8" rx="1" />
          <rect className="vk-wire__line" x="70" y="180" width="160" height="8" rx="1" />
          <rect className="vk-wire__line" x="70" y="204" width="180" height="8" rx="1" />
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <circle className="vk-wire__stroke-orange" cx="420" cy="170" r="36" fill="none" />
          <text className="vk-wire__label-strong" x="420" y="166" textAnchor="middle">
            Aligned?
          </text>
          <text className="vk-wire__label" x="420" y="186" textAnchor="middle">
            Unresolved
          </text>
          <path className="vk-wire__stroke-ink vk-wire__dash" d="M320 170 H384" fill="none" />
          <path className="vk-wire__stroke-ink vk-wire__dash" d="M456 170 H520" fill="none" />
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <rect className="vk-wire__panel" x="520" y="70" width="280" height="200" rx="3" />
          <rect className="vk-wire__fill-cyan" x="540" y="92" width="72" height="10" rx="2" />
          <text className="vk-wire__label-strong" x="660" y="130" textAnchor="middle">
            Observed delivery
          </text>
          <rect className="vk-wire__line" x="550" y="156" width="180" height="8" rx="1" />
          <rect className="vk-wire__line" x="550" y="180" width="140" height="8" rx="1" />
          <rect className="vk-wire__accent-orange" x="550" y="210" width="120" height="28" rx="3" />
          <text className="vk-wire__label" x="610" y="228" textAnchor="middle">
            Mention ≠ teach
          </text>
        </g>
      </svg>
    </Frame>
  )
}

/** Discovery — mentioned vs explained vs demonstrated. */
export function AqWireInstructionalDepth({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual graphic showing a concept mentioned, explained, and demonstrated"
      caption={caption}
      className={className}
      aspect="16 / 9"
    >
      <svg viewBox="0 0 640 360" role="img" aria-hidden="true">
        <text
          className="vk-wire__label-strong vk-wire__anim"
          style={{ '--wire-step': 0 } as CSSProperties}
          x="320"
          y="48"
          textAnchor="middle"
        >
          Example concept: Database indexing
        </text>

        {[
          {
            x: 40,
            title: 'Mentioned',
            body: 'Term appears in a sentence',
            fill: 'vk-wire__panel',
          },
          {
            x: 230,
            title: 'Explained',
            body: 'Purpose is described',
            fill: 'vk-wire__accent-cyan',
          },
          {
            x: 420,
            title: 'Demonstrated',
            body: 'Walked through an example',
            fill: 'vk-wire__accent-orange',
          },
        ].map((col, i) => (
          <g
            key={col.title}
            className="vk-wire__anim"
            style={{ '--wire-step': i + 1 } as CSSProperties}
          >
            <rect className={col.fill} x={col.x} y="80" width="180" height="200" rx="3" />
            <text
              className={i === 0 ? 'vk-wire__label-strong' : 'vk-wire__label-strong'}
              x={col.x + 90}
              y="140"
              textAnchor="middle"
            >
              {col.title}
            </text>
            <text className="vk-wire__label" x={col.x + 90} y="180" textAnchor="middle">
              {col.body}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

/** System — five-stage orchestration workflow. */
export function AqWireOrchestration({ caption, className }: WireProps) {
  const stages = ['Source', 'Observation', 'Relationships', 'Evaluation', 'SME Review']

  return (
    <Frame
      label="Simplified conceptual workflow of AI orchestration stages for instructional analysis"
      caption={caption}
      className={className}
      aspect="21 / 8"
    >
      <svg viewBox="0 0 900 340" role="img" aria-hidden="true">
        {stages.map((stage, i) => (
          <g
            key={stage}
            className="vk-wire__anim"
            style={{ '--wire-step': i } as CSSProperties}
          >
            <rect
              className={i === 4 ? 'vk-wire__accent-orange' : 'vk-wire__panel'}
              x={36 + i * 170}
              y="88"
              width="140"
              height="88"
              rx="3"
            />
            <text
              className="vk-wire__label-strong"
              x={106 + i * 170}
              y="140"
              textAnchor="middle"
            >
              {stage}
            </text>
            {i < 4 ? (
              <path
                className="vk-wire__stroke-ink"
                d={`M${176 + i * 170} 132 H${196 + i * 170}`}
                fill="none"
              />
            ) : null}
          </g>
        ))}

        <g className="vk-wire__anim" style={{ '--wire-step': 5 } as CSSProperties}>
          <rect className="vk-wire__accent-cyan" x="36" y="220" width="828" height="48" rx="3" />
          <text className="vk-wire__label-strong" x="450" y="250" textAnchor="middle">
            Evidence references · structured validation
          </text>
        </g>
      </svg>
    </Frame>
  )
}

/** Trust — observation / validation / human judgment. */
export function AqWireTrustLayers({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual layers of AI observation, evidence validation, and human judgment"
      caption={caption}
      className={className}
      aspect="16 / 9"
    >
      <svg viewBox="0 0 640 360" role="img" aria-hidden="true">
        {[
          { y: 48, label: '01 · AI observations', cls: 'vk-wire__panel' },
          { y: 132, label: '02 · Evidence & rule validation', cls: 'vk-wire__accent-cyan' },
          { y: 216, label: '03 · Human interpretation & action', cls: 'vk-wire__accent-orange' },
        ].map((row, i) => (
          <g
            key={row.label}
            className="vk-wire__anim"
            style={{ '--wire-step': i } as CSSProperties}
          >
            <rect className={row.cls} x="80" y={row.y} width="480" height="64" rx="3" />
            <text className="vk-wire__label-strong" x="320" y={row.y + 38} textAnchor="middle">
              {row.label}
            </text>
            {i < 2 ? (
              <path
                className="vk-wire__stroke-ink"
                d={`M320 ${row.y + 64} V${row.y + 84}`}
                fill="none"
              />
            ) : null}
          </g>
        ))}
      </svg>
    </Frame>
  )
}

/** Review experience — conceptual wiregraph of SME-facing review. */
export function AqWireReviewExperience({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual wiregraph of an SME-facing instructional review experience"
      caption={caption}
      className={className}
    >
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="24" y="28" width="592" height="344" rx="3" />

        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect className="vk-wire__panel" x="40" y="48" width="120" height="304" rx="3" />
          <rect className="vk-wire__fill-green" x="52" y="64" width="64" height="10" rx="2" />
          <rect className="vk-wire__line" x="52" y="92" width="96" height="6" rx="1" />
          <rect className="vk-wire__line" x="52" y="110" width="80" height="6" rx="1" />
          <rect className="vk-wire__line" x="52" y="128" width="88" height="6" rx="1" />
          <rect className="vk-wire__accent-cyan" x="52" y="160" width="96" height="28" rx="3" />
          <text className="vk-wire__label" x="70" y="372">
            Course
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <rect className="vk-wire__panel" x="176" y="48" width="280" height="140" rx="3" />
          <rect className="vk-wire__fill-orange" x="192" y="64" width="48" height="8" rx="2" />
          <rect className="vk-wire__line" x="192" y="88" width="200" height="6" rx="1" />
          <rect className="vk-wire__line" x="192" y="106" width="160" height="6" rx="1" />
          <rect className="vk-wire__chip" x="192" y="132" width="100" height="28" rx="3" />
          <rect className="vk-wire__chip vk-wire__chip--accent" x="304" y="132" width="100" height="28" rx="3" />
          <text className="vk-wire__label" x="280" y="210" textAnchor="middle">
            Learning objectives
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <rect className="vk-wire__panel" x="176" y="228" width="280" height="124" rx="3" />
          <rect className="vk-wire__line" x="192" y="252" width="180" height="6" rx="1" />
          <rect className="vk-wire__line" x="192" y="270" width="220" height="6" rx="1" />
          <rect className="vk-wire__line" x="192" y="288" width="140" height="6" rx="1" />
          <rect className="vk-wire__fill-cyan" x="192" y="312" width="120" height="20" rx="2" />
          <text className="vk-wire__label" x="280" y="372" textAnchor="middle">
            Evidence
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 3 } as CSSProperties}>
          <rect className="vk-wire__panel" x="472" y="48" width="128" height="304" rx="3" />
          <rect className="vk-wire__fill-orange" x="488" y="64" width="48" height="8" rx="2" />
          <rect className="vk-wire__chip" x="488" y="88" width="96" height="36" rx="3" />
          <rect className="vk-wire__chip" x="488" y="132" width="96" height="36" rx="3" />
          <rect className="vk-wire__chip vk-wire__chip--accent" x="488" y="176" width="96" height="36" rx="3" />
          <text className="vk-wire__label" x="508" y="372">
            Findings
          </text>
        </g>
      </svg>
    </Frame>
  )
}

/** Knowledge relationships graph. */
export function AqWireKnowledgeGraph({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual knowledge graph of instructional subjects, skills, and relationships"
      caption={caption}
      className={className}
      aspect="16 / 9"
    >
      <svg viewBox="0 0 640 360" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="24" y="24" width="592" height="312" rx="3" />

        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <path
            className="vk-wire__stroke-ink vk-wire__dash"
            d="M200 120 L320 180 L440 120 M320 180 L280 260 M320 180 L380 260"
            fill="none"
          />
        </g>

        {[
          { cx: 200, cy: 120, label: 'Subject', cls: 'vk-wire__fill-green' },
          { cx: 440, cy: 120, label: 'Skill', cls: 'vk-wire__fill-cyan' },
          { cx: 320, cy: 180, label: 'Concept', cls: 'vk-wire__accent-orange' },
          { cx: 280, cy: 260, label: 'Procedure', cls: 'vk-wire__panel' },
          { cx: 380, cy: 260, label: 'Example', cls: 'vk-wire__panel' },
        ].map((node, i) => (
          <g
            key={node.label}
            className="vk-wire__anim"
            style={{ '--wire-step': i + 1 } as CSSProperties}
          >
            <circle className={node.cls} cx={node.cx} cy={node.cy} r="36" />
            <text className="vk-wire__label-strong" x={node.cx} y={node.cy + 4} textAnchor="middle">
              {node.label}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

/** Iteration — concept → evaluation → refined. */
export function AqWireIteration({ caption, className }: WireProps) {
  return (
    <Frame
      label="Placeholder sequence for review iteration from initial concept to refined experience"
      caption={caption}
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 840 360" role="img" aria-hidden="true">
        {[
          { x: 60, title: 'Initial concept', cls: 'vk-wire__panel' },
          { x: 320, title: 'Evaluation', cls: 'vk-wire__accent-cyan' },
          { x: 580, title: 'Refined experience', cls: 'vk-wire__accent-orange' },
        ].map((step, i) => (
          <g
            key={step.title}
            className="vk-wire__anim"
            style={{ '--wire-step': i } as CSSProperties}
          >
            <rect className={step.cls} x={step.x} y="90" width="200" height="140" rx="3" />
            <text className="vk-wire__label-strong" x={step.x + 100} y="168" textAnchor="middle">
              {step.title}
            </text>
            {i < 2 ? (
              <path
                className="vk-wire__stroke-ink"
                d={`M${step.x + 200} 160 H${step.x + 260}`}
                fill="none"
              />
            ) : null}
          </g>
        ))}
        <text
          className="vk-wire__label vk-wire__anim"
          style={{ '--wire-step': 3 } as CSSProperties}
          x="420"
          y="290"
          textAnchor="middle"
        >
          Placeholders for future diagrams and artifacts
        </text>
      </svg>
    </Frame>
  )
}
