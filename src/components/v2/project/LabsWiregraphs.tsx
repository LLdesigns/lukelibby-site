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

/** Hero — objective → agents → validated lab → publication */
export function LabWireHero({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual illustration of an AI-assisted lab production system"
      caption={caption ?? 'Learning objective → specialized agents → validated lab → publication.'}
      className={className}
    >
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="24" y="28" width="592" height="344" rx="3" />

        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect className="vk-wire__fill-green" x="48" y="150" width="112" height="64" rx="3" />
          <text className="vk-wire__label-on-dark" x="104" y="188" textAnchor="middle">
            Objective
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <path className="vk-wire__stroke-ink vk-wire__dash" d="M160 182 H210" fill="none" />
          <rect className="vk-wire__panel" x="210" y="96" width="168" height="172" rx="3" />
          <text className="vk-wire__label-strong" x="294" y="124" textAnchor="middle">
            Specialized agents
          </text>
          <rect className="vk-wire__fill-cyan" x="228" y="140" width="132" height="28" rx="2" />
          <rect className="vk-wire__fill-orange" x="228" y="178" width="132" height="28" rx="2" />
          <rect className="vk-wire__line" x="228" y="216" width="100" height="8" rx="1" />
          <rect className="vk-wire__line" x="228" y="232" width="118" height="8" rx="1" />
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <path className="vk-wire__stroke-cyan" d="M378 182 H424" fill="none" />
          <rect className="vk-wire__accent-cyan" x="424" y="148" width="96" height="68" rx="3" />
          <text className="vk-wire__label-strong" x="472" y="188" textAnchor="middle">
            Validated
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 3 } as CSSProperties}>
          <path className="vk-wire__stroke-orange" d="M520 182 H552" fill="none" />
          <rect className="vk-wire__accent-orange" x="552" y="148" width="52" height="68" rx="3" />
          <text className="vk-wire__label-strong" x="578" y="188" textAnchor="middle">
            Pub
          </text>
        </g>

        <text
          className="vk-wire__label vk-wire__anim"
          style={{ '--wire-step': 4 } as CSSProperties}
          x="320"
          y="340"
          textAnchor="middle"
        >
          Context moves forward. Review stays human.
        </text>
      </svg>
    </Frame>
  )
}

/** Challenge — traditional vs AI-assisted timeline */
export function LabWireTimeline({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual timeline comparing traditional and AI-assisted lab production"
      caption={
        caption ??
        'Stages remained. Development and validation were reorganized and accelerated.'
      }
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 900 360" role="img" aria-hidden="true">
        <text className="vk-wire__label-strong" x="40" y="48">
          Traditional · 4–6 weeks
        </text>
        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect className="vk-wire__panel" x="40" y="64" width="820" height="56" rx="3" />
          <rect className="vk-wire__line" x="56" y="84" width="120" height="16" rx="2" />
          <rect className="vk-wire__line" x="188" y="84" width="100" height="16" rx="2" />
          <rect className="vk-wire__line" x="300" y="84" width="130" height="16" rx="2" />
          <rect className="vk-wire__line" x="442" y="84" width="110" height="16" rx="2" />
          <rect className="vk-wire__line" x="564" y="84" width="120" height="16" rx="2" />
          <rect className="vk-wire__line" x="696" y="84" width="140" height="16" rx="2" />
          <text className="vk-wire__label" x="116" y="132" textAnchor="middle">
            Setup
          </text>
          <text className="vk-wire__label" x="238" y="132" textAnchor="middle">
            Writing
          </text>
          <text className="vk-wire__label" x="365" y="132" textAnchor="middle">
            Exercises
          </text>
          <text className="vk-wire__label" x="497" y="132" textAnchor="middle">
            Validation
          </text>
          <text className="vk-wire__label" x="624" y="132" textAnchor="middle">
            QA
          </text>
          <text className="vk-wire__label" x="766" y="132" textAnchor="middle">
            Publish
          </text>
        </g>

        <text className="vk-wire__label-strong" x="40" y="196">
          AI-assisted · ~5 days
        </text>
        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <rect className="vk-wire__panel" x="40" y="212" width="520" height="56" rx="3" />
          <rect className="vk-wire__fill-green" x="56" y="228" width="72" height="24" rx="2" />
          <rect className="vk-wire__fill-cyan" x="140" y="228" width="88" height="24" rx="2" />
          <rect className="vk-wire__fill-orange" x="240" y="228" width="100" height="24" rx="2" />
          <rect className="vk-wire__line" x="352" y="228" width="80" height="24" rx="2" />
          <rect className="vk-wire__accent-cyan" x="444" y="228" width="96" height="24" rx="2" />
          <text className="vk-wire__label" x="92" y="292" textAnchor="middle">
            Research
          </text>
          <text className="vk-wire__label" x="184" y="292" textAnchor="middle">
            Structure
          </text>
          <text className="vk-wire__label" x="290" y="292" textAnchor="middle">
            Develop
          </text>
          <text className="vk-wire__label" x="392" y="292" textAnchor="middle">
            Verify
          </text>
          <text className="vk-wire__label" x="492" y="292" textAnchor="middle">
            Review
          </text>
        </g>

        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <path
            className="vk-wire__stroke-orange vk-wire__dash"
            d="M560 240 H700"
            fill="none"
          />
          <text className="vk-wire__label-strong" x="720" y="246">
            Same gates. Less wait.
          </text>
        </g>
      </svg>
    </Frame>
  )
}

/** Early experimentation — beginner path progression */
export function LabWireLearningPath({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual sequence of a beginner learning path from foundations to applied exercises"
      caption={caption ?? 'Foundations → practice → applied exercises.'}
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 840 320" role="img" aria-hidden="true">
        {[
          { x: 48, title: 'Concepts', detail: 'Foundations', fill: 'vk-wire__fill-green' },
          { x: 236, title: 'Syntax', detail: 'Guided practice', fill: 'vk-wire__fill-cyan' },
          { x: 424, title: 'Functions', detail: 'Structured tasks', fill: 'vk-wire__fill-orange' },
          { x: 612, title: 'Applied', detail: 'Hands-on lab', fill: 'vk-wire__accent-cyan' },
        ].map((step, i) => (
          <g key={step.title} className="vk-wire__anim" style={{ '--wire-step': i } as CSSProperties}>
            {i > 0 ? (
              <path
                className="vk-wire__stroke-ink vk-wire__dash"
                d={`M${step.x - 28} 150 H${step.x}`}
                fill="none"
              />
            ) : null}
            <rect className="vk-wire__panel" x={step.x} y="88" width="160" height="124" rx="3" />
            <rect className={step.fill} x={step.x + 16} y="108" width="48" height="10" rx="2" />
            <text className="vk-wire__label-strong" x={step.x + 80} y="150" textAnchor="middle">
              {step.title}
            </text>
            <text className="vk-wire__label" x={step.x + 80} y="178" textAnchor="middle">
              {step.detail}
            </text>
          </g>
        ))}
      </svg>
    </Frame>
  )
}

/** Multi-agent orchestration — six stages with context path */
export function LabWireOrchestration({ caption, className }: WireProps) {
  const stages = [
    { n: '01', title: 'Research', accent: 'vk-wire__fill-green' },
    { n: '02', title: 'Structure', accent: 'vk-wire__fill-cyan' },
    { n: '03', title: 'Develop', accent: 'vk-wire__fill-orange' },
    { n: '04', title: 'Validate', accent: 'vk-wire__line' },
    { n: '05', title: 'Verify', accent: 'vk-wire__accent-cyan' },
    { n: '06', title: 'Review', accent: 'vk-wire__accent-orange' },
  ]

  return (
    <Frame
      label="Conceptual representation of the AI-assisted multi-agent production workflow"
      caption={
        caption ?? 'Conceptual representation of the AI-assisted production workflow.'
      }
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 960 380" role="img" aria-hidden="true">
        {/* Context path behind stages */}
        <path
          className="vk-wire__stroke-ink vk-wire__dash lab-wire__context"
          d="M80 300 H880"
          fill="none"
        />
        <text className="vk-wire__label" x="480" y="332" textAnchor="middle">
          Relevant context passed forward — not the entire project each time
        </text>

        {stages.map((stage, i) => {
          const x = 48 + i * 150
          return (
            <g
              key={stage.n}
              className="vk-wire__anim"
              style={{ '--wire-step': i } as CSSProperties}
            >
              {i > 0 ? (
                <path
                  className="vk-wire__stroke-cyan"
                  d={`M${x - 22} 160 H${x}`}
                  fill="none"
                />
              ) : null}
              <rect className="vk-wire__panel" x={x} y="72" width="128" height="176" rx="3" />
              <rect className={stage.accent} x={x + 14} y="90" width="36" height="10" rx="2" />
              <text className="vk-wire__label" x={x + 64} y="128" textAnchor="middle">
                {stage.n}
              </text>
              <text className="vk-wire__label-strong" x={x + 64} y="158" textAnchor="middle">
                {stage.title}
              </text>
              <rect className="vk-wire__line" x={x + 18} y="178" width="92" height="6" rx="1" />
              <rect className="vk-wire__line" x={x + 18} y="194" width="72" height="6" rx="1" />
              <rect className="vk-wire__line" x={x + 18} y="210" width="84" height="6" rx="1" />
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** Feedback loops — lab + system improvement from shared review */
export function LabWireFeedbackLoops({ caption, className }: WireProps) {
  return (
    <Frame
      label="Conceptual diagram of lab improvement and system improvement feedback loops"
      caption={caption ?? 'One review process. Two improvement loops.'}
      className={className}
      aspect="16 / 9"
    >
      <svg viewBox="0 0 800 420" role="img" aria-hidden="true">
        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <circle
            cx="400"
            cy="210"
            r="58"
            className="vk-wire__stroke-orange"
            fill="none"
          />
          <rect className="vk-wire__fill-orange" x="352" y="186" width="96" height="48" rx="3" />
          <text className="vk-wire__label-on-dark" x="400" y="216" textAnchor="middle">
            Review
          </text>
        </g>

        {/* Lab loop — left */}
        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <path
            className="vk-wire__stroke-cyan"
            d="M346 190 C260 120, 160 120, 120 180 C90 230, 140 290, 220 300 C280 308, 330 270, 350 230"
            fill="none"
          />
          <rect className="vk-wire__panel" x="48" y="148" width="160" height="120" rx="3" />
          <rect className="vk-wire__fill-cyan" x="64" y="166" width="48" height="8" rx="2" />
          <text className="vk-wire__label-strong" x="128" y="200" textAnchor="middle">
            Lab loop
          </text>
          <text className="vk-wire__label" x="128" y="226" textAnchor="middle">
            Finding → fix
          </text>
          <text className="vk-wire__label" x="128" y="248" textAnchor="middle">
            → retest
          </text>
        </g>

        {/* System loop — right */}
        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <path
            className="vk-wire__stroke-green"
            d="M454 190 C540 120, 640 120, 680 180 C710 230, 660 290, 580 300 C520 308, 470 270, 450 230"
            fill="none"
          />
          <rect className="vk-wire__panel" x="592" y="148" width="160" height="120" rx="3" />
          <rect className="vk-wire__fill-green" x="608" y="166" width="48" height="8" rx="2" />
          <text className="vk-wire__label-strong" x="672" y="200" textAnchor="middle">
            System loop
          </text>
          <text className="vk-wire__label" x="672" y="226" textAnchor="middle">
            Pattern → update
          </text>
          <text className="vk-wire__label" x="672" y="248" textAnchor="middle">
            → next labs
          </text>
        </g>

        <text
          className="vk-wire__label vk-wire__anim"
          style={{ '--wire-step': 3 } as CSSProperties}
          x="400"
          y="380"
          textAnchor="middle"
        >
          Reviewers directed corrections. Agents did not self-heal the system.
        </text>
      </svg>
    </Frame>
  )
}
