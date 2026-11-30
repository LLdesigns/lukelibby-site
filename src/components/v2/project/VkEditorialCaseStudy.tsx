import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import type { VkEditorialCaseStudy as VkCaseStudyData, VkSection } from '../../../data/v2/projects/vkCaseStudyTypes'
import { ensureV3Font } from '../../../utils/v3Font'
import { ScrollToTopButton } from '../../ScrollToTopButton'
import { CaseStudyMedia } from './CaseStudyMedia'
import '../../../styles/videokit-case.css'

function useVkReveals(rootSelector: string, enabled: boolean) {
  useEffect(() => {
    if (!enabled) return
    const root = document.querySelector<HTMLElement>(rootSelector)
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
  }, [enabled, rootSelector])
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

function SectionBody({ section }: { section: VkSection }) {
  return (
    <>
      {section.paragraphs?.map((p) => (
        <p key={p} className="vk-body">
          {p}
        </p>
      ))}
      {section.items ? (
        <ul className="vk-issues">
          {section.items.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.body}</p>
            </li>
          ))}
        </ul>
      ) : null}
      {section.stages ? (
        <ol className="vk-stages">
          {section.stages.map((stage) => (
            <li key={stage.title}>
              <strong>{stage.title}</strong>
              <span>{stage.detail}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {section.takeaway ? <p className="vk-takeaway">{section.takeaway}</p> : null}
    </>
  )
}

function SectionMedia({ section }: { section: VkSection }) {
  if (section.compare) {
    return (
      <div className="vk-compare" data-reveal>
        <div className="vk-compare__item">
          <CaseStudyMedia
            id={section.compare.left.id}
            label={section.compare.left.label}
            aspect={section.compare.left.aspect ?? '16 / 10'}
            src={section.compare.left.src}
            alt={section.compare.left.alt}
            caption={section.compare.left.caption}
            size={section.compare.left.size}
          />
        </div>
        <div className="vk-compare__item">
          <CaseStudyMedia
            id={section.compare.right.id}
            label={section.compare.right.label}
            aspect={section.compare.right.aspect ?? '16 / 10'}
            src={section.compare.right.src}
            alt={section.compare.right.alt}
            caption={section.compare.right.caption}
            size={section.compare.right.size}
          />
        </div>
      </div>
    )
  }

  if (!section.media?.length) return null

  if (section.media.length === 1) {
    const m = section.media[0]
    return (
      <div data-reveal>
        <CaseStudyMedia
          id={m.id}
          label={m.label}
          aspect={m.aspect ?? '16 / 10'}
          src={m.src}
          alt={m.alt}
          caption={m.caption}
          size={m.size}
        />
      </div>
    )
  }

  return (
    <div className="vk-compare" data-reveal>
      {section.media.map((m) => (
        <div key={m.id} className="vk-compare__item">
          <CaseStudyMedia
            id={m.id}
            label={m.label}
            aspect={m.aspect ?? '16 / 10'}
            src={m.src}
            alt={m.alt}
            caption={m.caption}
            size={m.size}
          />
        </div>
      ))}
    </div>
  )
}

/** Shared editorial case-study shell used by Presentation Generation, OVRmaps, WyldTracks, Labs, Play It Pro. */
export function VkEditorialCaseStudy({
  study,
  rootClass = 'vk',
}: {
  study: VkCaseStudyData
  rootClass?: string
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const navId = `${study.slug}-sections`
  const titleId = `${study.slug}-title`
  const selector = `.${rootClass.split(' ').join('.')}`

  useEffect(() => {
    ensureV3Font()
  }, [])
  useVkReveals(selector, true)

  const navItems = study.sections.map((section) => ({ id: section.id, nav: section.nav }))

  return (
    <article className={rootClass} data-theme="light">
      <header className="vk-bar">
        <Link to="/work" className="vk-bar__back">
          <span aria-hidden="true">‹</span> All work
        </Link>
        <span className="vk-bar__crumb">{study.crumb}</span>
        <button
          type="button"
          className="vk-bar__menu"
          aria-expanded={menuOpen}
          aria-controls={navId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Sections'}
        </button>
      </header>
      <nav id={navId} className={menuOpen ? 'vk-nav is-open' : 'vk-nav'} aria-label="On this page">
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
        <section className="vk-sec vk-sec--hero" id="introduction" aria-labelledby={titleId}>
          <div className="vk-grid">
            <div className={`vk-col ${study.hero.media ? 'vk-col--5' : 'vk-col--8'}`} data-reveal>
              <p className="vk-kicker">{study.hero.eyebrow}</p>
              <div className="vk-hero__title-wrap">
                <span className="vk-hero__title-mark" aria-hidden="true" />
                <h1 id={titleId}>{study.hero.title}</h1>
              </div>
              {study.hero.lede ? <p className="vk-lede">{study.hero.lede}</p> : null}
              <p className="vk-body">{study.hero.intro}</p>
              <dl className="vk-meta">
                {study.hero.meta.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            {study.hero.media ? (
              <div className="vk-col vk-col--7 vk-hero__visual" data-reveal>
                <CaseStudyMedia
                  id={study.hero.media.id}
                  label={study.hero.media.label}
                  aspect={study.hero.media.aspect ?? '16 / 10'}
                  src={study.hero.media.src}
                  alt={study.hero.media.alt}
                  caption={study.hero.media.caption}
                  className="vk-wire--hero"
                />
              </div>
            ) : null}
          </div>
        </section>

        {study.sections.map((section) => {
          const headingId = `${study.slug}-${section.id}-title`
          const sticky = section.sticky !== false

          return (
            <section
              key={section.id}
              className="vk-sec"
              id={section.id}
              aria-labelledby={headingId}
            >
              <div className="vk-grid">
                <div className={`vk-col vk-col--4${sticky ? ' vk-sticky' : ''}`}>
                  <SectionHead label={section.label} title={section.title} titleId={headingId} />
                </div>
                <div className="vk-col vk-col--7 vk-col--start-5" data-reveal>
                  <SectionBody section={section} />
                </div>
                {section.metrics ? (
                  <div className="vk-col vk-col--12 vk-metrics" data-reveal>
                    {section.metrics.map((metric) => (
                      <div key={metric.label}>
                        <strong>{metric.value}</strong>
                        <p>{metric.label}</p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
              {(section.media || section.compare) && (
                <div className="vk-grid vk-sec-media">
                  <div className="vk-col vk-col--12">
                    <SectionMedia section={section} />
                  </div>
                </div>
              )}
            </section>
          )
        })}

        <footer className="vk-end">
          <Link to="/work">
            <span aria-hidden="true">‹</span> All work
          </Link>
          <Link to={study.next.href}>
            Next project / {study.next.label} <span aria-hidden="true">→</span>
          </Link>
        </footer>
      </div>

      <ScrollToTopButton />
    </article>
  )
}
