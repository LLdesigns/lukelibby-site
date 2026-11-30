const V3_FONT_HREF =
  'https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap'

/** Inject Space Grotesk once for v3 landing and case-study pages. */
export function ensureV3Font() {
  if (typeof document === 'undefined') return
  if (document.querySelector('link[data-v3-font="true"]')) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = V3_FONT_HREF
  link.dataset.v3Font = 'true'
  document.head.appendChild(link)
}
