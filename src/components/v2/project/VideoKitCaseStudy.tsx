import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { videokitCaseStudy } from '../../../data/v2/projects/videokitCaseStudy'
import { ensureV3Font } from '../../../utils/v3Font'
import { ScrollToTopButton } from '../../ScrollToTopButton'
import {
  WireCompareAfter,
  WireCompareBefore,
  WireEvolution,
  WireResearch,
  WireScanner,
  WireSolution,
  WireWorkflow,
  WireWorkspace,
} from './VideoKitWiregraphs'
import '../../../styles/videokit-case.css'

const cs = videokitCaseStudy

const navItems = [
  cs.problem,
  cs.discovery,
  cs.firstRelease,
  cs.iteration,
  cs.evolution,
  cs.solution,
  cs.impact,
  cs.reflection,
].map((section) => ({ id: section.id, nav: section.nav }))

function useVkReveals(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const root = document.querySelector<HTMLElement>('.vk')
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

/** Editorial VideoKit case study — homepage identity, 12-column compositions. */
export function VideoKitCaseStudy() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    ensureV3Font()
  }, [])
  useVkReveals(true)

  return (
    <article className="vk" data-theme="light">
      <header className="vk-bar">
        <Link to="/work" className="vk-bar__back">
          <span aria-hidden="true">‹</span> All work
        </Link>
        <span className="vk-bar__crumb">Video Review</span>
        <button
          type="button"
          className="vk-bar__menu"
          aria-expanded={menuOpen}
          aria-controls="vk-sections"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Sections'}
        </button>
      </header>
      <nav
        id="vk-sections"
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
        {/* Intro — split */}
        <section className="vk-sec vk-sec--hero" id="introduction" aria-labelledby="vk-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5" data-reveal>
              <p className="vk-kicker">{cs.hero.eyebrow}</p>
              <div className="vk-hero__title-wrap">
                <span className="vk-hero__title-mark" aria-hidden="true" />
                <h1 id="vk-title">{cs.hero.title}</h1>
              </div>
              <p className="vk-lede">{cs.hero.intro}</p>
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
              <WireWorkspace className="vk-wire--hero" />
            </div>
          </div>
        </section>

        {/* 01 Problem — text-led */}
        <section className="vk-sec" id={cs.problem.id} aria-labelledby="vk-problem-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.problem.label}
                title={cs.problem.title}
                titleId="vk-problem-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.problem.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <ul className="vk-issues">
                {cs.problem.issues.map((issue) => (
                  <li key={issue.title}>
                    <h3>{issue.title}</h3>
                    <p>{issue.body}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="vk-col vk-col--12" data-reveal>
              <WireWorkflow caption="Simplified production path before consolidation—review and feedback created extra loops." />
            </div>

            <figure
              className="vk-col vk-col--12 vk-timecost"
              data-reveal
              aria-label={cs.problem.timeCost.title}
            >
              <header className="vk-timecost__head">
                <div>
                  <p className="vk-timecost__eyebrow">{cs.problem.timeCost.eyebrow}</p>
                  <h3>{cs.problem.timeCost.title}</h3>
                  <p className="vk-timecost__meta">{cs.problem.timeCost.meta}</p>
                </div>
                <p className="vk-timecost__source">{cs.problem.timeCost.source}</p>
              </header>

              <ul className="vk-timecost__summary">
                {cs.problem.timeCost.summary.map((item) => (
                  <li key={item.label} data-tone={item.tone}>
                    <span>{item.label}</span>
                    <strong>{item.value}</strong>
                  </li>
                ))}
              </ul>

              <div className="vk-timecost__block">
                <p className="vk-timecost__label">{cs.problem.timeCost.courseTimeline.label}</p>
                <div className="vk-timecost__bar">
                  {cs.problem.timeCost.courseTimeline.segments.map((segment) => (
                    <div
                      key={segment.label}
                      className="vk-timecost__seg"
                      data-tone={segment.tone}
                      style={{ flexGrow: segment.days, flexBasis: 0 }}
                      title={segment.label}
                    >
                      {segment.days >= 40 ? <span>{segment.label}</span> : null}
                    </div>
                  ))}
                </div>
                <div className="vk-timecost__scale">
                  <span>{cs.problem.timeCost.courseTimeline.start}</span>
                  {cs.problem.timeCost.courseTimeline.markers.map((marker) => (
                    <span key={marker.label}>{marker.label}</span>
                  ))}
                </div>
              </div>

              <div className="vk-timecost__block">
                <p className="vk-timecost__label">{cs.problem.timeCost.reviewZoom.label}</p>
                <div className="vk-timecost__bar vk-timecost__bar--zoom">
                  {cs.problem.timeCost.reviewZoom.segments.map((segment) => (
                    <div
                      key={segment.label}
                      className="vk-timecost__seg"
                      data-tone={segment.tone}
                      style={{ flexGrow: segment.days, flexBasis: 0 }}
                    >
                      <span>{segment.label}</span>
                    </div>
                  ))}
                </div>
                <div className="vk-timecost__scale">
                  <span>{cs.problem.timeCost.reviewZoom.start}</span>
                  <span>{cs.problem.timeCost.reviewZoom.end}</span>
                </div>
              </div>

              <figcaption>{cs.problem.timeCost.assumptions}</figcaption>
            </figure>
          </div>
        </section>

        {/* 02 Discovery — split + full-width research sequence */}
        <section className="vk-sec" id={cs.discovery.id} aria-labelledby="vk-discovery-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5">
              <SectionHead
                label={cs.discovery.label}
                title={cs.discovery.title}
                titleId="vk-discovery-title"
              />
              <div data-reveal>
                {cs.discovery.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <ul className="vk-themes">
                  {cs.discovery.themes.map((theme) => (
                    <li key={theme.title}>
                      <h3>{theme.title}</h3>
                      <p>{theme.body}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <WireResearch caption="Discovery — Direction: interviews to themes to product opportunities." />
            </div>
            <ol className="vk-col vk-col--12 vk-stages" data-reveal>
              {cs.discovery.stages.map((stage) => (
                <li key={stage.title}>
                  <strong>{stage.title}</strong>
                  <span>{stage.detail}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 03 First release — split */}
        <section
          className="vk-sec"
          id={cs.firstRelease.id}
          aria-labelledby="vk-first-release-title"
        >
          <div className="vk-grid">
            <div className="vk-col vk-col--5">
              <SectionHead
                label={cs.firstRelease.label}
                title={cs.firstRelease.title}
                titleId="vk-first-release-title"
              />
              <div data-reveal>
                {cs.firstRelease.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <ul className="vk-checks">
                  {cs.firstRelease.checks.map((check) => (
                    <li key={check}>{check}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <WireScanner caption="Repeatable quality checks, evaluated automatically." />
            </div>
          </div>
        </section>

        {/* 04 Iteration — comparison-led */}
        <section className="vk-sec" id={cs.iteration.id} aria-labelledby="vk-iteration-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--10">
              <SectionHead
                label={cs.iteration.label}
                title={cs.iteration.title}
                titleId="vk-iteration-title"
              />
            </div>
            <div className="vk-col vk-col--10" data-reveal>
              {cs.iteration.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
            <div className="vk-col vk-col--12 vk-compare" data-reveal>
              <div className="vk-compare__item">
                <WireCompareBefore />
                <p className="vk-compare__cap">
                  <strong>{cs.iteration.beforeAfter.before.title}</strong>
                  {cs.iteration.beforeAfter.before.body}
                </p>
              </div>
              <div className="vk-compare__item">
                <WireCompareAfter />
                <p className="vk-compare__cap">
                  <strong>{cs.iteration.beforeAfter.after.title}</strong>
                  {cs.iteration.beforeAfter.after.body}{' '}
                  {cs.iteration.beforeAfter.after.presets.join(' · ')}.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 05 Evolution */}
        <section className="vk-sec" id={cs.evolution.id} aria-labelledby="vk-evolution-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.evolution.label}
                title={cs.evolution.title}
                titleId="vk-evolution-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.evolution.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <ol className="vk-timeline">
                {cs.evolution.phases.map((phase) => (
                  <li key={phase.title}>
                    <span className="vk-timeline__idx">{phase.title}</span>
                    <div>
                      <strong>{phase.subtitle}</strong>
                      <p>{phase.detail}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="vk-body vk-body--tight">{cs.evolution.adoption}</p>
            </div>
            <div className="vk-col vk-col--12" data-reveal>
              <WireEvolution />
            </div>
          </div>
        </section>

        {/* 06 Solution */}
        <section className="vk-sec" id={cs.solution.id} aria-labelledby="vk-solution-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--8">
              <SectionHead
                label={cs.solution.label}
                title={cs.solution.title}
                titleId="vk-solution-title"
              />
              <div data-reveal>
                {cs.solution.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <ul className="vk-col vk-col--12 vk-areas" data-reveal>
              {cs.solution.concepts.map((concept) => (
                <li key={concept.title}>
                  <h3>{concept.title}</h3>
                  <p>{concept.body}</p>
                </li>
              ))}
            </ul>
            <div className="vk-col vk-col--12" data-reveal>
              <WireSolution />
            </div>
          </div>
        </section>

        {/* 07 Impact */}
        <section className="vk-sec" id={cs.impact.id} aria-labelledby="vk-impact-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.impact.label}
                title={cs.impact.title}
                titleId="vk-impact-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.impact.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
            <div className="vk-col vk-col--12 vk-metrics" data-reveal>
              {cs.impact.metrics.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 08 Reflection */}
        <section className="vk-sec" id={cs.reflection.id} aria-labelledby="vk-reflection-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.reflection.label}
                title={cs.reflection.title}
                titleId="vk-reflection-title"
              />
            </div>
            <div className="vk-col vk-col--6 vk-col--start-5" data-reveal>
              {cs.reflection.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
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
