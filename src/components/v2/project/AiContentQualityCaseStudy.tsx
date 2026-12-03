import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { aiContentQualityCaseStudy } from '../../../data/v2/projects/aiContentQualityCaseStudy'
import { ensureV3Font } from '../../../utils/v3Font'
import { ScrollToTopButton } from '../../ScrollToTopButton'
import {
  AqWireDeclaredVsDelivered,
  AqWireHero,
  AqWireInstructionalDepth,
  AqWireIteration,
  AqWireKnowledgeGraph,
  AqWireOrchestration,
  AqWireReviewExperience,
  AqWireTrustLayers,
} from './AiContentQualityWiregraphs'
import '../../../styles/videokit-case.css'
import '../../../styles/ai-quality-case.css'

const cs = aiContentQualityCaseStudy

const navItems = [
  cs.problem,
  cs.discovery,
  cs.approach,
  cs.system,
  cs.trust,
  cs.experience,
  cs.testing,
  cs.outcome,
  cs.reflection,
].map((section) => ({ id: section.id, nav: section.nav }))

function useAqReveals(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const root = document.querySelector<HTMLElement>('.vk.aq')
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

/** Editorial AI content-quality case study — shared .vk system as VideoKit / SlideKit. */
export function AiContentQualityCaseStudy() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    ensureV3Font()
  }, [])
  useAqReveals(true)

  return (
    <article className="vk aq" data-theme="light">
      <header className="vk-bar">
        <Link to="/work" className="vk-bar__back">
          <span aria-hidden="true">‹</span> All work
        </Link>
        <span className="vk-bar__crumb">AI Quality Review</span>
        <button
          type="button"
          className="vk-bar__menu"
          aria-expanded={menuOpen}
          aria-controls="aq-sections"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Sections'}
        </button>
      </header>
      <nav
        id="aq-sections"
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
        <section className="vk-sec vk-sec--hero" id="introduction" aria-labelledby="aq-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5" data-reveal>
              <p className="vk-kicker">{cs.hero.eyebrow}</p>
              <div className="vk-hero__title-wrap">
                <span className="vk-hero__title-mark" aria-hidden="true" />
                <h1 id="aq-title">{cs.hero.title}</h1>
              </div>
              <p className="vk-lede">{cs.hero.lede}</p>
              <p className="vk-body">{cs.hero.intro}</p>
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
              <AqWireHero className="vk-wire--hero" />
            </div>
          </div>
        </section>

        {/* 01 Problem */}
        <section className="vk-sec" id={cs.problem.id} aria-labelledby="aq-problem-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4 aq-sticky">
              <SectionHead
                label={cs.problem.label}
                title={cs.problem.title}
                titleId="aq-problem-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.problem.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <p className="aq-question">{cs.problem.question}</p>
              <ul className="vk-issues">
                {cs.problem.challenges.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="vk-grid aq-sec-media" data-reveal>
            <div className="vk-col vk-col--12">
              <AqWireDeclaredVsDelivered />
            </div>
          </div>
        </section>

        {/* 02 Discovery */}
        <section className="vk-sec" id={cs.discovery.id} aria-labelledby="aq-discovery-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 aq-sticky">
              <SectionHead
                label={cs.discovery.label}
                title={cs.discovery.title}
                titleId="aq-discovery-title"
              />
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              {cs.discovery.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <div className="aq-finding">
                <h3>{cs.discovery.finding.title}</h3>
                <p>{cs.discovery.finding.body}</p>
              </div>
              <p className="aq-framing">{cs.discovery.framing}</p>
            </div>
          </div>
          <div className="vk-grid aq-sec-media" data-reveal>
            <div className="vk-col vk-col--12">
              <AqWireInstructionalDepth />
            </div>
          </div>
        </section>

        {/* 03 Approach */}
        <section className="vk-sec" id={cs.approach.id} aria-labelledby="aq-approach-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 aq-sticky">
              <SectionHead
                label={cs.approach.label}
                title={cs.approach.title}
                titleId="aq-approach-title"
              />
              <div data-reveal>
                {cs.approach.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <ul className="vk-themes">
                {cs.approach.principles.map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
              <p className="vk-takeaway">{cs.approach.highlight}</p>
            </div>
          </div>
        </section>

        {/* 04 System design */}
        <section className="vk-sec" id={cs.system.id} aria-labelledby="aq-system-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--10">
              <SectionHead
                label={cs.system.label}
                title={cs.system.title}
                titleId="aq-system-title"
              />
            </div>
            <div className="vk-col vk-col--10" data-reveal>
              {cs.system.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
            <ul className="vk-col vk-col--12 vk-areas" data-reveal>
              {cs.system.stages.map((stage) => (
                <li key={stage.title}>
                  <h3>{stage.title}</h3>
                  <p>{stage.body}</p>
                </li>
              ))}
            </ul>
            <div className="vk-col vk-col--12" data-reveal>
              <AqWireOrchestration />
            </div>
            <div className="vk-col vk-col--8" data-reveal>
              <ul className="aq-rationale">
                {cs.system.rationale.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="vk-body vk-body--tight">{cs.system.rationaleClose}</p>
            </div>
          </div>
        </section>

        {/* 05 Trust */}
        <section className="vk-sec" id={cs.trust.id} aria-labelledby="aq-trust-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 aq-sticky">
              <SectionHead
                label={cs.trust.label}
                title={cs.trust.title}
                titleId="aq-trust-title"
              />
              <div data-reveal>
                {cs.trust.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
                <p className="vk-takeaway">{cs.trust.highlight}</p>
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <AqWireTrustLayers />
            </div>
          </div>
        </section>

        {/* 06 Review experience */}
        <section className="vk-sec" id={cs.experience.id} aria-labelledby="aq-experience-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--5 aq-sticky">
              <SectionHead
                label={cs.experience.label}
                title={cs.experience.title}
                titleId="aq-experience-title"
              />
              <div data-reveal>
                {cs.experience.paragraphs.map((p) => (
                  <p key={p} className="vk-body">
                    {p}
                  </p>
                ))}
              </div>
            </div>
            <div className="vk-col vk-col--7" data-reveal>
              <ul className="vk-issues">
                {cs.experience.facets.map((facet) => (
                  <li key={facet.title}>
                    <h3>{facet.title}</h3>
                    <p>{facet.body}</p>
                    <p className="aq-why">
                      <strong>Why:</strong> {facet.why}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="vk-grid aq-sec-media" data-reveal>
            <div className="vk-col vk-col--12 aq-dual-media">
              <AqWireReviewExperience />
              <AqWireKnowledgeGraph />
            </div>
            <p className="vk-col vk-col--8 vk-body vk-body--tight">
              {cs.experience.closing}
            </p>
          </div>
        </section>

        {/* 07 Testing */}
        <section className="vk-sec" id={cs.testing.id} aria-labelledby="aq-testing-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4 aq-sticky">
              <SectionHead
                label={cs.testing.label}
                title={cs.testing.title}
                titleId="aq-testing-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.testing.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
              <ul className="vk-themes">
                {cs.testing.themes.map((theme) => (
                  <li key={theme.title}>
                    <h3>{theme.title}</h3>
                    <p>{theme.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="vk-grid aq-sec-media" data-reveal>
            <div className="vk-col vk-col--12">
              <AqWireIteration />
            </div>
          </div>
        </section>

        {/* 08 Outcome */}
        <section className="vk-sec" id={cs.outcome.id} aria-labelledby="aq-outcome-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.outcome.label}
                title={cs.outcome.title}
                titleId="aq-outcome-title"
              />
            </div>
            <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
              {cs.outcome.paragraphs.map((p) => (
                <p key={p} className="vk-body">
                  {p}
                </p>
              ))}
            </div>
            <div className="vk-col vk-col--12 vk-metrics" data-reveal>
              {cs.outcome.highlights.map((metric) => (
                <div key={metric.label}>
                  <strong>{metric.value}</strong>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 09 Reflection */}
        <section className="vk-sec" id={cs.reflection.id} aria-labelledby="aq-reflection-title">
          <div className="vk-grid">
            <div className="vk-col vk-col--4">
              <SectionHead
                label={cs.reflection.label}
                title={cs.reflection.title}
                titleId="aq-reflection-title"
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
