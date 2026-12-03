export const SITE_URL = 'https://lukelibby.com'

export const siteMeta = {
  name: 'Luke Libby',
  title: 'Luke Libby — Creative Technologist',
  tagline: 'Creative Technologist and Product Designer',
  description:
    'I help teams move from friction to flow. I partner with organizations to uncover operational bottlenecks, redesign workflows, and build the systems, processes, and technology that help teams create and deliver better work.',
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
