import portfolioLight from '@/assets/work/portfolio-light.jpg'
import portfolioDark from '@/assets/work/portfolio-dark.jpg'
import type { Project } from '@/types'

/**
 * Add a new project by appending an object here and the Work section picks it up.
 * Only `id`, `title`, `subtitle` and `status` are required. Add `image` (+ `imageDark`), `description`,
 * `highlights`, `tech`, `repo` (GitHub) or `href` (live site) and the card shows them.
 */
export const projects: Project[] = [
  {
    id: 'this-portfolio',
    title: 'This portfolio',
    subtitle: 'Personal project',
    image: portfolioLight,
    imageDark: portfolioDark,
    description: 'The site you are on. I built it, wrote its tests and deployed it on AWS.',
    highlights: [
      'Pages load pre-rendered and move between sections without a full reload.',
      'Works on phones, supports light and dark themes, and turns motion off for visitors who ask for less of it.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'Playwright', 'AWS Amplify'],
    repo: 'https://github.com/ShivaHariniB/portfolio-website',
    status: 'live',
  },
  {
    id: 'analytics-case-study',
    title: 'Data Analytics Case Study',
    subtitle: 'SQL, Python and a dashboard',
    status: 'soon',
  },
  {
    id: 'brand-landing-page',
    title: 'Brand Landing Page',
    subtitle: 'Live website',
    status: 'soon',
  },
]
