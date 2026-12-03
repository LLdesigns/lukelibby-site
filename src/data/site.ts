export const SITE_URL = 'https://lukelibby.com'

export const siteMeta = {
  name: 'Luke Libby',
  title: 'Luke Libby — Creative Technologist',
  tagline: 'AI-Native Product Builder / Creative Technologist',
  description:
    "I help teams move from friction to flow. I'm a designer, builder, and naturally curious person. I use AI coding agents to turn ideas into working software, whether that's solving a frustrating business problem or building something I wish existed. From the first sketch to the production release, I enjoy figuring out how all the pieces fit together.",
  locale: 'en_US',
  defaultImagePath: '/images/luke-libby.png',
  twitterHandle: '@lukelibby',
  linkedInUrl: 'https://www.linkedin.com/in/luke-libby1/',
} as const

export function absoluteUrl(path: string): string {
  if (path.startsWith('http://') || path.startsWith('https://')) return path
  const normalized = path.startsWith('/') ? path : `/${path}`
  return `${SITE_URL}${normalized}`
}

export function formatPageTitle(pageTitle: string): string {
  if (pageTitle.includes('Luke Libby')) return pageTitle
  return `${pageTitle} — Luke Libby`
}
