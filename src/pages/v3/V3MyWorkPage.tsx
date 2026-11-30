import { Link } from 'react-router-dom'
import { V3AccentShapes } from '../../components/v3/V3AccentShapes'
import { V3Shell } from '../../components/v3/V3Shell'
import { v3AllWork } from '../../data/v3/landing'
import { withBasePath } from '../../utils/basePath'

export function V3MyWorkPage() {
  return (
    <V3Shell
      title="My Work"
      description="All product work by Luke Libby — internal tools, AI workflows, outdoor products, and learning systems."
      pathname="/work"
      workIndex
    >
      <div className="v3__frame">
        <header className="v3-work-bar">
          <Link className="v3-work-bar__back" to="/">
            <span aria-hidden="true">‹</span> Back
          </Link>
          <V3AccentShapes variant="rail">
            <h1 className="v3-work-bar__title">My Work</h1>
          </V3AccentShapes>
        </header>

        <section aria-label="All work">
          <div className="v3-work-grid">
            {v3AllWork.map((item) => (
              <Link
                key={item.id}
                className="v3-work-tile"
                to={item.href}
                aria-label={`${item.title} — ${item.form}`}
                data-reveal
              >
                <img
                  src={withBasePath(item.image)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
                <span className="v3-work-tile__meta">
                  <span className="v3-work-tile__type">{item.type}</span>
                  <span className="v3-work-tile__title">{item.title}</span>
                  <span className="v3-work-tile__form">{item.form}</span>
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </V3Shell>
  )
}
