import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { slidekitCaseStudy } from '../../../data/v2/projects/slidekitCaseStudy'
import { ensureV3Font } from '../../../utils/v3Font'
import { ScrollToTopButton } from '../../ScrollToTopButton'
import {
  SkWireAfter,
  SkWireAuthoring,
  SkWireBefore,
  SkWireEvolution,
  SkWireFriction,
  SkWireHero,
  SkWireSeventy,
  SkWireSolution,
  SkWireStrategy,
} from './SlideKitWiregraphs'
import '../../../styles/videokit-case.css'
import '../../../styles/slidekit-case.css'

const cs = slidekitCaseStudy

const navItems = [
  cs.problem,
  cs.discovery,
  cs.strategy,
  cs.firstSolution,
  cs.iteration,
  cs.solution,
  cs.impact,
  cs.reflection,
].map((section) => ({ id: section.id, nav: section.nav }))

function useSkReveals(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const root = document.querySelector<HTMLElement>('.vk.sk')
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

/** Editorial SlideKit case study — same system as VideoKit / homepage. */
export function SlideKitCaseStudy() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    ensureV3Font()
  }, [])
  useSkReveals(true)

  return (
    <article className="vk sk" data-theme="light">
      <header className="vk-bar">
        <Link to="/work" className="vk-bar__back">
          <span aria-hidden="true">‹</span> All work
        </Link>
        <span className="vk-bar__crumb">Presentation Toolset</span>
        <button
          type="button"
          className="vk-bar__menu"
          aria-expanded={menuOpen}
          aria-controls="sk-sections"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Sections'}
        </button>
      </header>
      <nav
        id="sk-sections"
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
        <section className="vk-sec vk-sec--hero" id="introduction" aria-labelledby="sk-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5" data-reveal>
              <p className="vk-kicker">{cs.hero.eyebrow}</p>
              <div className="vk-hero__title-wrap">
                <span className="vk-hero__title-mark" aria-hidden="true" />
                <h1 id="sk-title">{cs.hero.title}</h1>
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
              <span className="vk-hero__shape-orange" aria-hidden="true" />
              <span className="vk-hero__shape-cyan" aria-hidden="true" />
              <SkWireHero className="vk-wire--hero" />
            </div>
          </div>
        </section>

        {/* 01 Problem */}
        <section className="vk-sec" id={cs.problem.id} aria-labelledby="sk-problem-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.problem.label}
                title={cs.problem.title}
                titleId="sk-problem-title"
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
              <SkWireFriction />
            </div>
          </div>
        </section>

        {/* 02 Discovery */}
        <section className="vk-sec" id={cs.discovery.id} aria-labelledby="sk-discovery-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5">
              <SectionHead
                label={cs.discovery.label}
                title={cs.discovery.title}
                titleId="sk-discovery-title"
              />
              <div data-reveal>
                {cs.discovery.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <ul className="sk-focus">
                  {cs.discovery.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <SkWireSeventy
                value={cs.discovery.finding.value}
                label={cs.discovery.finding.label}
                caption={cs.discovery.finding.caption}
              />
            </div>
          </div>
        </section>

        {/* 03 Strategy */}
        <section className="vk-sec" id={cs.strategy.id} aria-labelledby="sk-strategy-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5">
              <SectionHead
                label={cs.strategy.label}
                title={cs.strategy.title}
                titleId="sk-strategy-title"
              />
              <div data-reveal>
                {cs.strategy.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <ul className="vk-themes">
                  {cs.strategy.objectives.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </li>
                  ))}
                </ul>
                <p className="vk-takeaway sk-reasoning">{cs.strategy.reasoning}</p>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <SkWireStrategy />
            </div>
          </div>
        </section>

        {/* 04 First solution */}
        <section
          className="vk-sec"
          id={cs.firstSolution.id}
          aria-labelledby="sk-first-solution-title"
        >
          <div className="vk-grid">
            <div className="vk-col vk-col--5">
              <SectionHead
                label={cs.firstSolution.label}
                title={cs.firstSolution.title}
                titleId="sk-first-solution-title"
              />
              <div data-reveal>
                {cs.firstSolution.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <ul className="vk-issues">
                  {cs.firstSolution.capabilities.map((item) => (
                    <li key={item.title}>
                      <h3>{item.title}</h3>
                      <p>{item.body}</p>
                    </li>
                  ))}
                </ul>
                <p className="vk-body vk-body--tight">{cs.firstSolution.technical}</p>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <SkWireAuthoring />
            </div>
          </div>
        </section>

        {/* 05 Iteration */}
        <section className="vk-sec" id={cs.iteration.id} aria-labelledby="sk-iteration-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--10">
              <SectionHead
                label={cs.iteration.label}
                title={cs.iteration.title}
                titleId="sk-iteration-title"
              />
            </div>
            <div className="vk-col vk-col--10" data-reveal>
              {cs.iteration.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <ul className="vk-issues">
                {cs.iteration.themes.map((theme) => (
                  <li key={theme.title}>
                    <h3>{theme.title}</h3>
                    <p>{theme.body}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="vk-col vk-col--12 vk-compare" data-reveal>
              <div className="vk-compare__item">
                <SkWireBefore />
                <p className="vk-compare__cap">
                  <strong>{cs.iteration.before.title}</strong>
                  {cs.iteration.before.body}
                </p>
              </div>
              <div className="vk-compare__item">
                <SkWireAfter />
                <p className="vk-compare__cap">
                  <strong>{cs.iteration.after.title}</strong>
                  {cs.iteration.after.body}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 06 Solution */}
        <section className="vk-sec" id={cs.solution.id} aria-labelledby="sk-solution-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--8">
              <SectionHead
                label={cs.solution.label}
                title={cs.solution.title}
                titleId="sk-solution-title"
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
              {cs.solution.principles.map((item) => (
                <li key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </li>
              ))}
            </ul>
            <div className="vk-col vk-col--12" data-reveal>
              <SkWireSolution />
            </div>
            <p className="vk-col vk-col--8 vk-body vk-body--tight sk-related" data-reveal>
              {cs.solution.videokitNote}
            </p>
          </div>
        </section>

        {/* 07 Impact */}
        <section className="vk-sec" id={cs.impact.id} aria-labelledby="sk-impact-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.impact.label}
                title={cs.impact.title}
                titleId="sk-impact-title"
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
        <section className="vk-sec" id={cs.reflection.id} aria-labelledby="sk-reflection-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.reflection.label}
                title={cs.reflection.title}
                titleId="sk-reflection-title"
              />
            </div>
            <div className="vk-col vk-col--6 vk-col--start-5" data-reveal>
              {cs.reflection.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
            <div className="vk-col vk-col--12" data-reveal>
              <SkWireEvolution />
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
