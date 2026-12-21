export interface Project {
  id: string
  title: string
  subtitle: string
  /** Path to a thumbnail under src/assets or public. Optional until the project ships. */
  image?: string
  /** Optional dark-theme version of `image`. Without it, `image` is used in both themes. */
  imageDark?: string
  /** Live URL or case-study link. */
  href?: string
  /** GitHub repository, shown as a "View code" button. */
  repo?: string
  /** Short summary, shown on the project's card. */
  description?: string
  /** Bullet points, shown on the project's card. */
  highlights?: string[]
  /** Technologies used, shown on the project's card. */
  tech?: string[]
  status: 'live' | 'soon'
}

export interface TimelineEntry {
  id: string
  /** Work gets a solid dot on the line, education a dashed one. */
  kind: 'work' | 'education'
  /** Shown beside the line on wide screens. */
  year: string
  period: string
  title: string
  org: string
  points: string[]
  /** Technologies, shown as small tags under the points. */
  tags?: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface OfferCard {
  id: string
  title: string
  points: string[]
  highlight?: boolean
}
