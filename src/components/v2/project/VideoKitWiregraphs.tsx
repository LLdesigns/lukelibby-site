import type { CSSProperties, ReactNode } from 'react'

type WiregraphProps = {
  caption?: string
  className?: string
  /** true = full disclaimer; string = custom note; false = omit */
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
}: WiregraphProps & { children: ReactNode; label: string; aspect?: string }) {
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

/** Shared browser-frame review workspace used by hero + solution. */
function ReviewWorkspaceArt() {
  return (
    <svg viewBox="28 12 844 420" role="img" aria-hidden="true">
      {/* Browser chrome */}
      <rect x="28" y="12" width="844" height="420" rx="8" fill="#fff" stroke="#d8d6d2" strokeWidth="2" />
      <rect x="28" y="12" width="844" height="36" rx="8" fill="#eceae6" />
      <rect x="28" y="36" width="844" height="12" fill="#eceae6" />
      <circle cx="48" cy="30" r="5" fill="#e66e42" />
      <circle cx="66" cy="30" r="5" fill="#e0a15c" />
      <circle cx="84" cy="30" r="5" fill="#20d369" />
      <rect x="280" y="22" width="340" height="16" rx="8" fill="#fff" />

      {/* Left — content */}
      <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
        <rect x="44" y="60" width="168" height="352" fill="#f7f6f4" />
        <rect x="56" y="76" width="144" height="72" rx="3" fill="#fff" stroke="#d8d6d2" strokeWidth="1.5" />
        <rect className="vk-wire__ink" x="68" y="88" width="48" height="32" rx="2" />
        <polygon className="vk-wire__fill-orange" points="84,98 96,104 84,110" />
        <rect className="vk-wire__line" x="124" y="94" width="60" height="5" rx="1" />
        <rect className="vk-wire__line" x="124" y="106" width="44" height="5" rx="1" />

        {[0, 1, 2, 3, 4].map((i) => {
          const y = 168 + i * 42
          const accents = [
            'vk-wire__fill-orange',
            'vk-wire__fill-cyan',
            'vk-wire__fill-green',
            'vk-wire__fill-orange',
            'vk-wire__fill-cyan',
          ]
          return (
            <g key={i}>
              <rect className={accents[i]} x="56" y={y} width="28" height="28" rx="2" />
              <rect className="vk-wire__line" x="94" y={y + 6} width="90" height="5" rx="1" />
              <rect className="vk-wire__line" x="94" y={y + 16} width="64" height="5" rx="1" />
            </g>
          )
        })}
      </g>

      {/* Center — media + timeline */}
      <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
        <rect className="vk-wire__ink" x="228" y="68" width="400" height="200" rx="3" />
        <path d="M248 228 L320 138 L360 178 L420 118 L520 208 L600 158 L628 228 Z" fill="#2a2a2a" />
        <circle className="vk-wire__fill-orange" cx="428" cy="158" r="28" />
        <polygon points="418,144 446,158 418,172" fill="#fff" />

        <rect x="228" y="280" width="400" height="118" rx="3" fill="#f0efec" />
        <text className="vk-wire__label" x="240" y="300">
          0:02:44
        </text>
        <text className="vk-wire__label" x="580" y="300" textAnchor="end">
          0:12:00
        </text>

        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <rect
            key={i}
            x={240 + i * 52}
            y="312"
            width="46"
            height="22"
            rx="2"
            fill={i % 2 === 0 ? '#d4d3cf' : '#b8dce4'}
          />
        ))}

        <rect x="240" y="342" width="376" height="22" rx="2" fill="#c5e8ef" />
        <path
          d="M248 353 H268 L280 346 L294 360 L310 348 L328 358 L348 345 L370 356 L392 347 L414 359 L436 348 L458 354 L480 346 L502 358 L524 349 L546 355 H608"
          fill="none"
          stroke="#08c5d8"
          strokeWidth="2"
        />

        <rect x="240" y="372" width="80" height="12" rx="2" fill="#e66e42" />
        <rect x="330" y="372" width="40" height="12" rx="2" fill="#d4d3cf" />
        <rect x="380" y="372" width="100" height="12" rx="2" fill="#e66e42" />
        <rect x="490" y="372" width="60" height="12" rx="2" fill="#d4d3cf" />
        <rect x="560" y="372" width="56" height="12" rx="2" fill="#e0a15c" />

        <line x1="360" y1="306" x2="360" y2="388" stroke="#e66e42" strokeWidth="2" />
        <circle cx="360" cy="306" r="4" fill="#e66e42" />
      </g>

      {/* Right — findings */}
      <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
        <rect x="644" y="60" width="212" height="352" fill="#f7f6f4" />

        {[
          { y: 76, accent: 'vk-wire__fill-orange' },
          { y: 156, accent: 'vk-wire__fill-cyan' },
          { y: 236, accent: 'vk-wire__fill-green' },
          { y: 316, accent: 'vk-wire__fill-orange' },
        ].map((card, i) => (
          <g key={card.y}>
            <rect
              x="658"
              y={card.y}
              width="184"
              height={i === 3 ? 78 : 68}
              rx="3"
              fill="#fff"
              stroke="#d8d6d2"
              strokeWidth="1.5"
            />
            <rect className={card.accent} x="658" y={card.y} width="36" height="6" rx="1" />
            <rect className="vk-wire__line" x="672" y={card.y + 20} width="140" height="5" rx="1" />
            <rect className="vk-wire__line" x="672" y={card.y + 34} width="110" height="5" rx="1" />
            <rect className="vk-wire__line" x="672" y={card.y + 48} width="124" height="5" rx="1" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Abstract review workspace — hero. */
export function WireWorkspace({ caption, className, note = true }: WiregraphProps) {
  return (
    <Frame
      label="Abstract review workspace with content, media timeline, and findings"
      caption={caption}
      className={className}
      note={note}
      aspect="16 / 9"
    >
      <ReviewWorkspaceArt />
    </Frame>
  )
}

/** Fragmented production workflow. */
export function WireWorkflow({ caption, className }: WiregraphProps) {
  const labels = ['SME', 'Submit', 'Review', 'Feedback', 'Revise', 'Resubmit'] as const
  const boxW = 100
  const gap = 40
  const step = boxW + gap
  const rowW = labels.length * boxW + (labels.length - 1) * gap
  const viewW = 960
  const startX = (viewW - rowW) / 2

  return (
    <Frame
      label="Simplified production workflow"
      caption={caption}
      className={className}
      aspect="21 / 9"
    >
      <svg viewBox={`0 0 ${viewW} 360`} role="img" aria-hidden="true">
        {labels.map((label, i) => {
          const x = startX + i * step
          return (
            <g
              key={label}
              className="vk-wire__anim"
              style={{ '--wire-step': i } as CSSProperties}
            >
              <rect
                className={i === 2 || i === 3 ? 'vk-wire__accent-cyan' : 'vk-wire__panel'}
                x={x}
                y="120"
                width={boxW}
                height="72"
                rx="3"
              />
              <text className="vk-wire__label-strong" x={x + boxW / 2} y="162" textAnchor="middle">
                {label}
              </text>
              {i < labels.length - 1 ? (
                <path
                  className="vk-wire__stroke-orange"
                  d={`M${x + boxW + 8} 156 H${x + step - 8}`}
                  markerEnd="url(#vk-wire-arrow)"
                />
              ) : null}
            </g>
          )
        })}
        <defs>
          <marker id="vk-wire-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path className="vk-wire__fill-orange" d="M0,0 L6,3 L0,6 Z" />
          </marker>
        </defs>
        <path
          className="vk-wire__stroke-ink vk-wire__dash"
          d={`M${startX + rowW - 40} 200 C${startX + rowW + 20} 240, ${startX + 40} 250, ${startX + 50} 192`}
          fill="none"
        />
        <text className="vk-wire__label" x={viewW / 2} y="280" textAnchor="middle">
          Extra review cycles from disconnected tools
        </text>
      </svg>
    </Frame>
  )
}

/** Stakeholder research synthesis — discovery → direction. */
export function WireResearch({ caption, className }: WiregraphProps) {
  const cardFills = ['#f3c4b0', '#c5d6e4', '#c8e0c4'] as const
  const themes = [
    { title: 'Automation', body: 'Repeatable checks.', fill: '#f3c4b0' },
    { title: 'Fragmentation', body: 'Scattered feedback.', fill: '#c5d6e4' },
    { title: 'Early feedback', body: 'Late issue detection.', fill: '#c8e0c4' },
  ] as const

  return (
    <Frame
      label="Discovery direction: stakeholder interviews synthesizing into product opportunities"
      caption={caption}
      className={className}
      aspect="16 / 10"
      note={false}
    >
      <svg viewBox="0 0 800 500" role="img" aria-hidden="true">
        <rect width="800" height="500" fill="#f5f4f2" />

        {/* Interview cards — 3×5 */}
        {[0, 1, 2].map((col) =>
          [0, 1, 2, 3, 4].map((row) => {
            const x = 48 + col * 78
            const y = 56 + row * 58
            return (
              <g
                key={`${col}-${row}`}
                className="vk-wire__anim"
                style={{ '--wire-step': col } as CSSProperties}
              >
                <rect x={x} y={y} width="68" height="48" rx="3" fill={cardFills[col]} />
                <rect x={x + 10} y={y + 12} width="40" height="4" rx="1" fill="#9a9a9a" />
                <rect x={x + 10} y={y + 22} width="48" height="4" rx="1" fill="#b0b0b0" />
                <rect x={x + 10} y={y + 32} width="32" height="4" rx="1" fill="#b0b0b0" />
              </g>
            )
          }),
        )}

        <text className="vk-wire__label-strong" x="155" y="370" textAnchor="middle">
          15 — 20
        </text>
        <text className="vk-wire__label" x="155" y="392" textAnchor="middle">
          Stakeholder interviews
        </text>

        {/* Fork into themes */}
        <path d="M290 210 H330" fill="none" stroke="#c8c8c8" strokeWidth="2" />
        <path
          d="M330 122 V298 M330 122 H380 M330 210 H380 M330 298 H380"
          fill="none"
          stroke="#c8c8c8"
          strokeWidth="2"
        />

        {/* Theme cards */}
        {themes.map((theme, i) => {
          const y = 88 + i * 88
          return (
            <g
              key={theme.title}
              className="vk-wire__anim"
              style={{ '--wire-step': i + 3 } as CSSProperties}
            >
              <rect x="380" y={y} width="170" height="68" rx="3" fill={theme.fill} />
              <text className="vk-wire__label-strong" x="396" y={y + 28}>
                {theme.title}
              </text>
              <text className="vk-wire__label" x="396" y={y + 48}>
                {theme.body}
              </text>
            </g>
          )
        })}

        {/* Bracket out to opportunities */}
        <path
          d="M550 122 H568 V278 H550 M568 200 H600"
          fill="none"
          stroke="#c8c8c8"
          strokeWidth="2"
        />
        <polygon points="600,194 612,200 600,206" fill="#c8c8c8" />

        <g className="vk-wire__anim" style={{ '--wire-step': 6 } as CSSProperties}>
          <rect className="vk-wire__ink" x="612" y="156" width="150" height="88" rx="3" />
          <text className="vk-wire__label-on-dark" x="628" y="190">
            Product opportunities
          </text>
          <line x1="628" y1="204" x2="742" y2="204" stroke="rgba(245,244,242,0.35)" strokeWidth="1" />
          <text className="vk-wire__label-on-dark" x="628" y="228" opacity="0.85">
            Prioritized for testing
          </text>
        </g>

        <text className="vk-wire__label" x="760" y="470" textAnchor="end">
          Discovery — Direction
        </text>
      </svg>
    </Frame>
  )
}

/** Early scanner concept — source media → automated checks → findings. */
export function WireScanner({ caption, className }: WiregraphProps) {
  const checks = [
    { label: 'Audio loudness', ok: true, meta: '−16 LUFS' },
    { label: 'Peak detection', ok: false, meta: '−1.2 dB' },
    { label: 'Noise & silence', ok: true, meta: 'Pass' },
    { label: 'Black frames', ok: false, meta: '3 frames' },
    { label: 'Production standards', ok: true, meta: '12 / 12' },
  ] as const

  return (
    <Frame
      label="Automated scanner evaluating source media into actionable quality findings"
      caption={caption}
      className={className}
      aspect="16 / 9"
      note={false}
    >
      <svg viewBox="0 0 900 480" role="img" aria-hidden="true">
        <rect width="900" height="480" fill="#f5f4f2" />

        {/* Source media */}
        <g className="vk-wire__anim" style={{ '--wire-step': 0 } as CSSProperties}>
          <rect x="48" y="120" width="160" height="160" rx="4" fill="#e8e7e4" />
          <rect className="vk-wire__ink" x="72" y="144" width="112" height="72" rx="2" />
          <polygon className="vk-wire__fill-orange" points="112,168 132,180 112,192" />
          <rect x="72" y="232" width="88" height="6" rx="1" fill="#b8b7b3" />
          <rect x="72" y="246" width="64" height="6" rx="1" fill="#c9c8c4" />
          <text className="vk-wire__label-strong" x="128" y="320" textAnchor="middle">
            Source media
          </text>
        </g>

        <path d="M220 200 H268" fill="none" stroke="#e66e42" strokeWidth="3" />
        <polygon points="268,194 282,200 268,206" fill="#e66e42" />

        {/* Automated scanner */}
        <g className="vk-wire__anim" style={{ '--wire-step': 1 } as CSSProperties}>
          <rect x="290" y="56" width="300" height="320" rx="4" fill="none" stroke="#08c5d8" strokeWidth="3" />
          <rect className="vk-wire__ink" x="290" y="56" width="300" height="48" rx="4" />
          <rect className="vk-wire__ink" x="290" y="88" width="300" height="16" />
          <text
            className="vk-wire__label-on-dark"
            x="440"
            y="88"
            textAnchor="middle"
            style={{ fontSize: '15px', letterSpacing: '0.04em' }}
          >
            Automated scanner
          </text>

          {checks.map((check, i) => {
            const y = 124 + i * 46
            return (
              <g key={check.label}>
                <rect x="310" y={y} width="260" height="36" rx="3" fill="#fff" />
                <circle
                  className={check.ok ? 'vk-wire__fill-green' : 'vk-wire__fill-orange'}
                  cx="330"
                  cy={y + 18}
                  r="7"
                />
                <text className="vk-wire__label-strong" x="348" y={y + 22}>
                  {check.label}
                </text>
                <text className="vk-wire__label" x="550" y={y + 22} textAnchor="end">
                  {check.meta}
                </text>
              </g>
            )
          })}
        </g>

        <path d="M602 200 H650" fill="none" stroke="#e66e42" strokeWidth="3" />
        <polygon points="650,194 664,200 650,206" fill="#e66e42" />

        {/* Actionable results */}
        <g className="vk-wire__anim" style={{ '--wire-step': 2 } as CSSProperties}>
          <rect x="672" y="120" width="180" height="160" rx="4" fill="#e8e7e4" />
          <text className="vk-wire__label-strong" x="762" y="152" textAnchor="middle">
            Quality findings
          </text>
          {[
            { y: 172, ok: false, w: 110 },
            { y: 198, ok: true, w: 90 },
            { y: 224, ok: false, w: 100 },
          ].map((row) => (
            <g key={row.y}>
              <circle
                className={row.ok ? 'vk-wire__fill-green' : 'vk-wire__fill-orange'}
                cx="700"
                cy={row.y}
                r="6"
              />
              <rect x="716" y={row.y - 4} width={row.w} height="8" rx="2" fill="#b8b7b3" />
            </g>
          ))}
          <text className="vk-wire__label-strong" x="762" y="320" textAnchor="middle">
            Actionable results
          </text>
        </g>

        <text className="vk-wire__label" x="450" y="440" textAnchor="middle">
          Repeatable quality checks, evaluated automatically
        </text>
      </svg>
    </Frame>
  )
}

/** Before: many discrete controls. */
export function WireCompareBefore({ caption, className }: WiregraphProps) {
  return (
    <Frame
      label="Before: many individual controls"
      caption={caption}
      className={className}
      note
    >
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="32" y="32" width="576" height="336" rx="3" />
        <text className="vk-wire__label-strong" x="56" y="64">
          Analyzer options
        </text>
        {Array.from({ length: 12 }).map((_, i) => {
          const col = i % 3
          const row = Math.floor(i / 3)
          return (
            <g key={i} transform={`translate(${56 + col * 180}, ${92 + row * 58})`}>
              <rect className="vk-wire__panel" x="0" y="0" width="150" height="44" rx="3" />
              <rect className="vk-wire__chip" x="12" y="14" width="18" height="16" rx="2" />
              <rect className="vk-wire__line" x="42" y="18" width="84" height="8" rx="1" />
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** After: content-based presets. */
export function WireCompareAfter({ caption, className }: WiregraphProps) {
  const presets = [
    { label: 'Audio', accent: 'vk-wire__fill-orange' },
    { label: 'Video', accent: 'vk-wire__fill-cyan' },
    { label: 'Face to camera', accent: 'vk-wire__fill-green' },
  ] as const

  return (
    <Frame label="After: content-based presets" caption={caption} className={className}>
      <svg viewBox="0 0 640 400" role="img" aria-hidden="true">
        <rect className="vk-wire__surface" x="32" y="32" width="576" height="336" rx="3" />
        {presets.map((item, i) => {
          const x = 88 + i * 172
          return (
            <g
              key={item.label}
              className="vk-wire__anim"
              style={{ '--wire-step': i } as CSSProperties}
            >
              <rect className="vk-wire__panel" x={x} y="110" width="148" height="180" rx="3" />
              <rect className={item.accent} x={x + 22} y="146" width="104" height="64" rx="3" />
              <text className="vk-wire__label-strong" x={x + 74} y="250" textAnchor="middle">
                {item.label}
              </text>
              <rect className="vk-wire__line" x={x + 30} y="266" width="88" height="8" rx="1" />
            </g>
          )
        })}
      </svg>
    </Frame>
  )
}

/** Three-stage product evolution — scanner → review → unified. */
export function WireEvolution({ caption, className, note }: WiregraphProps) {
  const stages = [
    { n: '01', title: 'Scanner', detail: 'Automated checks', accent: 'vk-wire__fill-green' },
    { n: '02', title: 'Review', detail: 'Findings on media', accent: 'vk-wire__fill-cyan' },
    { n: '03', title: 'Unified', detail: 'Shared workspace', accent: 'vk-wire__fill-orange' },
  ]

  return (
    <Frame
      label="Product evolution stages"
      caption={caption}
      className={className}
      note={note ?? true}
      aspect="21 / 9"
    >
      <svg viewBox="0 0 840 360" role="img" aria-hidden="true">
        <defs>
          <marker id="vk-evo-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path className="vk-wire__fill-orange" d="M0,0 L6,3 L0,6 Z" />
          </marker>
        </defs>
        {stages.map((stage, i) => {
          const x = 60 + i * 260
          return (
            <g
              key={stage.n}
              className="vk-wire__anim"
              style={{ '--wire-step': i } as CSSProperties}
            >
              <text className="vk-wire__label" x={x + 90} y="88" textAnchor="middle">
                {stage.n}
              </text>
              <circle className={stage.accent} cx={x + 90} cy="140" r="28" />
              <text className="vk-wire__label-strong" x={x + 90} y="200" textAnchor="middle">
                {stage.title}
              </text>
              <text className="vk-wire__label" x={x + 90} y="224" textAnchor="middle">
                {stage.detail}
              </text>
              {i < stages.length - 1 ? (
                <path
                  className="vk-wire__stroke-orange"
                  d={`M${x + 130} 140 H${x + 220}`}
                  markerEnd="url(#vk-evo-arrow)"
                />
              ) : null}
            </g>
          )
        })}
        <path className="vk-wire__stroke-ink vk-wire__dash" d="M60 280 H780" fill="none" />
        <text className="vk-wire__label" x="420" y="312" textAnchor="middle">
          From isolated analysis to collaborative review
        </text>
      </svg>
    </Frame>
  )
}

/** Rich abstract solution workspace. */
export function WireSolution({ caption, className, note }: WiregraphProps) {
  return (
    <Frame
      label="Abstract review workspace with content, media timeline, and findings"
      caption={caption}
      className={className}
      note={note ?? true}
      aspect="16 / 9"
    >
      <ReviewWorkspaceArt />
    </Frame>
  )
}
