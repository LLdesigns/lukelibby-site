/** Shared content shape for editorial .vk case studies (Presentation Generation, OVRmaps, etc.). */

export type VkMetaItem = { label: string; value: string }

export type VkListItem = { title: string; body: string }

export type VkMedia = {
  id: string
  label: string
  src?: string
  alt?: string
  caption?: string
  aspect?: string
  /** Constrain tall phone screenshots so they aren't upscaled full-bleed. */
  size?: 'phone'
}

export type VkSection = {
  id: string
  nav: string
  label: string
  title: string
  paragraphs?: string[]
  items?: VkListItem[]
  stages?: { title: string; detail: string }[]
  media?: VkMedia[]
  compare?: { left: VkMedia; right: VkMedia }
  metrics?: { value: string; label: string }[]
  takeaway?: string
  /** sticky left label + scrolling right content */
  sticky?: boolean
}

export type VkEditorialCaseStudy = {
  slug: string
  title: string
  crumb: string
  description: string
  next: { label: string; href: string }
  hero: {
    eyebrow: string
    title: string
    lede?: string
    intro: string
    meta: VkMetaItem[]
    media?: VkMedia
  }
  sections: VkSection[]
}
