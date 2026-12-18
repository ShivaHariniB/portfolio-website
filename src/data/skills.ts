import type { OfferCard, SkillGroup } from '@/types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    items: ['JavaScript', 'TypeScript', 'Java', 'Kotlin', 'SQL (MySQL)', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frameworks and integration',
    items: ['React', 'Cordova', 'REST APIs', 'Native module integration'],
  },
  {
    title: 'DevOps and tools',
    items: ['Jenkins', 'Git', 'Postman', 'Android Studio', 'VS Code', 'IntelliJ IDEA'],
  },
  {
    title: 'Concepts',
    items: [
      'OOP',
      'SOLID principles',
      'Design patterns',
      'Data structures and algorithms',
      'Responsive design',
    ],
  },
]

export const offers: OfferCard[] = [
  {
    id: 'web',
    title: 'Web Applications',
    points: [
      'React and TypeScript interfaces',
      'REST API integration',
      'Responsive layouts',
      'Production support and hotfixes',
    ],
  },
  {
    id: 'mobile',
    title: 'Mobile Apps',
    highlight: true,
    points: [
      'Cross-platform React and Cordova',
      'Native Android in Java and Kotlin',
      'Bluetooth printer integration',
      'Jenkins CI/CD and Play Store releases',
    ],
  },
  {
    id: 'data',
    title: 'Data & Cloud',
    points: [
      'SQL and Python analysis',
      'Generative AI workflows',
      'Statistical modeling',
      'AWS deployments (learning)',
    ],
  },
]
