import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { labsCaseStudy } from '../../../data/v2/projects/labsCaseStudy'
import { ensureV3Font } from '../../../utils/v3Font'
import { ScrollToTopButton } from '../../ScrollToTopButton'
import {
  LabWireFeedbackLoops,
  LabWireHero,
  LabWireLearningPath,
  LabWireOrchestration,
  LabWireTimeline,
} from './LabsWiregraphs'
import '../../../styles/videokit-case.css'
import '../../../styles/labs-case.css'

const cs = labsCaseStudy

const navItems = [
  cs.challenge,
  cs.experiment,
  cs.workflow,
  cs.orchestration,
  cs.testing,
  cs.outcome,
  cs.reflection,
].map((section) => ({ id: section.id, nav: section.nav }))

function useLabReveals(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const root = document.querySelector<HTMLElement>('.vk.lab')
    if (!root) return
    const nodes = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal]'))
    if (!nodes.length) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((node) => node.classList.add('is-in'))
      return
    }

    const reveal = (node: HTMLElement, delayMs: number) => {
      if (node.classList.contains('is-in')) return
      node.style.setProperty('--reveal-delay', `${delayMs}ms`)
      void node.getBoundingClientRect()
      node.classList.add('is-in')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const pending = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .filter((node) => !node.classList.contains('is-in'))
          .sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top)

        pending.forEach((node, index) => {
          reveal(node, Math.min(index * 80, 320))
          observer.unobserve(node)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [enabled])
}

function SectionHead({
  label,
  title,
  titleId,
}: {
  label: string
  title: string
  titleId: string
}) {
  return (
    <header className="vk-sec__head" data-reveal>
      <p className="vk-sec__label">{label}</p>
      <h2 id={titleId}>{title}</h2>
    </header>
  )
}

/** Editorial AI-assisted lab production case study — shared .vk shell. */
export function LabsCaseStudy() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    ensureV3Font()
  }, [])
  useLabReveals(true)

  return (
    <article className="vk lab" data-theme="light">
      <header className="vk-bar">
        <Link to="/work" className="vk-bar__back">
          <span aria-hidden="true">‹</span> All work
        </Link>
        <span className="vk-bar__crumb">{cs.crumb}</span>
        <button
          type="button"
          className="vk-bar__menu"
          aria-expanded={menuOpen}
          aria-controls="lab-sections"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Sections'}
        </button>
      </header>
      <nav
        id="lab-sections"
        className={menuOpen ? 'vk-nav is-open' : 'vk-nav'}
        aria-label="On this page"
      >
        <ul>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
                {item.nav}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="vk-frame">
        {/* Intro */}
        <section className="vk-sec vk-sec--hero" id="introduction" aria-labelledby="lab-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5" data-reveal>
              <p className="vk-kicker">{cs.hero.eyebrow}</p>
              <div className="vk-hero__title-wrap">
                <span className="vk-hero__title-mark" aria-hidden="true" />
                <h1 id="lab-title">{cs.hero.title}</h1>
              </div>
              <p className="vk-lede">{cs.hero.lede}</p>
              <div className="lab-hero-copy">
                {cs.hero.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
              </div>
              <p className="vk-confidential">
                Due to company confidentiality, I can&apos;t show the actual product visuals. These are
                representative illustrations.
              </p>
              <dl className="vk-meta">
                {cs.hero.meta.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="vk-col vk-col--7 vk-hero__visual" data-reveal>
              <span className="vk-hero__shape-orange" aria-hidden="true" />
              <span className="vk-hero__shape-cyan" aria-hidden="true" />
              <LabWireHero className="vk-wire--hero" />
            </div>
          </div>
        </section>

        {/* 01 Challenge */}
        <section className="vk-sec" id={cs.challenge.id} aria-labelledby="lab-challenge-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4 lab-sticky">
              <SectionHead
                label={cs.challenge.label}
                title={cs.challenge.title}
                titleId="lab-challenge-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.challenge.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <ul className="lab-compare" aria-label="Production turnaround comparison">
                {cs.challenge.comparison.map((item) => (
                  <li key={item.label} data-tone={item.tone}>
                    <p className="lab-compare__label">{item.label}</p>
                    <p className="lab-compare__value">{item.value}</p>
                    <p className="lab-compare__detail">{item.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="vk-grid lab-sec-media" data-reveal>
            <div className="vk-col vk-col--12">
              <LabWireTimeline />
            </div>
          </div>
        </section>

        {/* 02 Experimentation */}
        <section className="vk-sec" id={cs.experiment.id} aria-labelledby="lab-experiment-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 lab-sticky">
              <SectionHead
                label={cs.experiment.label}
                title={cs.experiment.title}
                titleId="lab-experiment-title"
              />
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              {cs.experiment.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <ul className="vk-issues">
                {cs.experiment.tests.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="vk-grid lab-sec-media" data-reveal>
            <div className="vk-col vk-col--12">
              <LabWireLearningPath />
            </div>
          </div>
        </section>

        {/* 03 Workflow */}
        <section className="vk-sec" id={cs.workflow.id} aria-labelledby="lab-workflow-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 lab-sticky">
              <SectionHead
                label={cs.workflow.label}
                title={cs.workflow.title}
                titleId="lab-workflow-title"
              />
              <div data-reveal>
                {cs.workflow.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <ul className="vk-themes">
                {cs.workflow.considerations.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
              <p className="vk-takeaway">{cs.workflow.highlight}</p>
            </div>
          </div>
        </section>

        {/* 04 Orchestration */}
        <section
          className="vk-sec"
          id={cs.orchestration.id}
          aria-labelledby="lab-orchestration-title"
        >
          <div className="vk-grid">
            <div className="vk-col vk-col--10">
              <SectionHead
                label={cs.orchestration.label}
                title={cs.orchestration.title}
                titleId="lab-orchestration-title"
              />
            </div>
            <div className="vk-col vk-col--10" data-reveal>
              {cs.orchestration.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
            <ul className="vk-col vk-col--12 vk-areas" data-reveal>
              {cs.orchestration.stages.map((stage) => (
                <li key={stage.title}>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="vk-grid lab-sec-media" data-reveal>
            <div className="vk-col vk-col--12">
              <LabWireOrchestration />
            </div>
          </div>
          <div className="vk-grid lab-sec-follow" data-reveal>
            <div className="vk-col vk-col--8">
              {cs.orchestration.rationale.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 05 Testing */}
        <section className="vk-sec" id={cs.testing.id} aria-labelledby="lab-testing-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 lab-sticky">
              <SectionHead
                label={cs.testing.label}
                title={cs.testing.title}
                titleId="lab-testing-title"
              />
              <div data-reveal>
                {cs.testing.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <div className="lab-finding">
                  <p>{cs.testing.why}</p>
                </div>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <LabWireFeedbackLoops />
              <ul className="lab-evidence" aria-label="Testing evidence">
                {cs.testing.evidence.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 06 Outcome */}
        <section className="vk-sec" id={cs.outcome.id} aria-labelledby="lab-outcome-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.outcome.label}
                title={cs.outcome.title}
                titleId="lab-outcome-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.outcome.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <p className="lab-outcome-compare">{cs.outcome.comparison}</p>
              <p className="vk-body vk-body--tight">{cs.outcome.quality}</p>
            </div>
            <div className="vk-col vk-col--12 vk-metrics" data-reveal>
              {cs.outcome.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 07 Reflection */}
        <section className="vk-sec" id={cs.reflection.id} aria-labelledby="lab-reflection-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.reflection.label}
                title={cs.reflection.title}
                titleId="lab-reflection-title"
              />
            </div>
            <div className="vk-col vk-col--6 vk-col--start-5" data-reveal>
              {cs.reflection.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <p className="vk-takeaway">{cs.reflection.takeaway}</p>
            </div>
          </div>
        </section>

        <footer className="vk-end">
          <Link to="/work">
            <span aria-hidden="true">‹</span> All work
          </Link>
          <Link to={cs.next.href}>
            Next project / {cs.next.label} <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>

      <ScrollToTopButton />
    </article>
  )
}
