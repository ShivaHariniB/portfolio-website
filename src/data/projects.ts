import portfolioLight from '@/assets/work/portfolio-light.jpg'
import portfolioDark from '@/assets/work/portfolio-dark.jpg'
import type { Project } from '@/types'

/**
 * Add a new project by appending an object here and the Work section picks it up.
 * Only projects with status 'live' are shown; 'soon' ones are drafts and stay hidden.
 * Only `id`, `title`, `subtitle` and `status` are required. Add `image` (+ `imageDark`), `description`,
 * `highlights`, `tech` or `href` (live site) and the card shows them.
 */
export const projects: Project[] = [
  {
    id: 'this-portfolio',
    title: 'This portfolio',
    subtitle: 'Personal project',
    image: portfolioLight,
    imageDark: portfolioDark,
    description: 'The site you are on, built with React and TypeScript and hosted on AWS Amplify.',
    highlights: [
      "Used React Router to pre-render the page, so you aren't waiting on JavaScript to read it.",
      'Built on shared components, so a code change in one place shows up everywhere.',
      'Every push to main goes live on its own through Amplify.',
    ],
    tech: ['React', 'TypeScript', 'Vite', 'React Router', 'AWS Amplify'],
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
