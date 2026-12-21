import type { TimelineEntry } from '@/types'

/** One list for work and education, newest first. The Timeline draws it as a single path. */
export const career: TimelineEntry[] = [
  {
    id: 'uw',
    kind: 'education',
    year: '2027',
    period: 'Expected Jun 2027',
    title: 'M.S. Information Systems',
    org: 'University of Washington, Foster School of Business',
    points: ['Business data analytics, statistical modeling and generative AI workflows.'],
  },
  {
    id: 'zoho',
    kind: 'work',
    year: '2023',
    period: 'Jul 2023 – Feb 2024',
    title: 'Frontend Engineer',
    org: 'Zoho Corporation · Member of Technical Staff',
    points: [
      "Built and maintained features for the Inventory Management mobile app in Zoho's Finance suite.",
      'Collaborated cross-functionally with product managers, QA, backend engineers, and customer support to reproduce issues, validate fixes, and clarify inventory feature edge cases during onboarding.',
      'Fixed production support tickets and shipped enhancements from user feedback during customer onboarding.',
      'Maintained day-to-day operational stability for the EarnSmart application following the GoFrugal–Zoho integration.',
    ],
    tags: ['React', 'Java', 'Kotlin', 'Android'],
  },
  {
    id: 'gofrugal',
    kind: 'work',
    year: '2022',
    period: 'Feb 2022 – Jul 2023',
    title: 'App Developer',
    org: 'GoFrugal Technologies · Member of Technical Staff',
    points: [
      'Owned the EarnSmart cross-platform sales-rep app (React + Cordova for Android/iOS), serving 50,000+ field sales representatives with order management, returns, location tracking, and transaction workflows..',
      'Maintained and supported native deep-linking between the React app and Java/Android Bluetooth receipt-printing apps, coordinating with product owners and customers to resolve field issues.',
      'Delivered biweekly fixes and minor enhancements, alongside larger feature integrations taking 2–4 weeks from build to release.',
      'Managed the Jenkins pipeline across development, testing and production, and published regular releases to Google Play.',
    ],
    tags: ['React', 'Cordova', 'Jenkins', 'Google Play'],
  },
  {
    id: 'star',
    kind: 'work',
    year: '2021',
    period: 'Jan 2021 – Jan 2022',
    title: 'Software Engineer',
    org: 'Star Systems Pvt. Ltd. · Web App Developer',
    points: [
      'Moved the CTBids online estate-sales platform from a legacy system to React.js, and made it mobile-friendly.',
      'Built the seller portal screens: sales with search filters (title, client, start dates, location and more), item lists with edit, and item creation with media upload.',
      'Also built the invoice, buyer/bidder, reports and messages screens, each with its own layout.',
      'Built the admin portal end to end: the same screens as the seller portal, plus extra admin features.',
      'Owned modules from design through release, made the layout responsive across breakpoints, and fixed bugs and support tickets.',
    ],
    tags: ['React.js', 'Seller portal', 'Admin portal', 'Responsive design'],
  },
  {
    id: 'anna',
    kind: 'education',
    year: '2016',
    period: 'Aug 2016 – Sep 2020',
    title: 'B.Tech Information Technology',
    org: 'Madras Institute of Technology, Anna University',
    points: [],
  },
]
