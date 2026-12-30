import aboutPhoto from '@/assets/images/harini-about.jpg?w=336;666&format=avif;webp;jpg&as=picture'
import heroPhoto from '@/assets/images/harini-hero.png?w=480;950&format=avif;webp;png&as=picture'

export const site = {
  name: 'Harini Balakumaran',
  /** Full legal name, shown in the footer. */
  fullName: 'Shiva Harini Balakumaran',
  firstName: 'Harini',
  /** Live address. Link previews need the full address of the preview image. */
  url: 'https://portfolio-website-k6db22.amplify.app',
  email: 'hariniavish@gmail.com',
  location: 'Seattle, WA',
  linkedin: 'https://www.linkedin.com/in/shiva-harini-balakumaran-605ba2171/',
  github: 'https://github.com/ShivaHariniB',
  heroTitle: ['Harini', 'Balakumaran'] as const,
  heroLead: "Software engineer. I've built sales, auction and inventory apps for web and mobile.",
  heroText:
    "Three years at Zoho, GoFrugal and Star Systems. Now doing my Master's in Information Systems at the University of Washington.",
  heroStatus: 'Permanent Resident · Open to full-time roles in Seattle',
  /** Place the PDF at public/Harini_Resume.pdf */
  resume: '/Harini_Resume.pdf',
  heroPhoto,
  aboutPhoto,
  nav: [
    { id: 'home', label: 'Home' },
    { id: 'experience', label: 'Experience' },
    { id: 'work', label: 'Work' },
    { id: 'skills', label: 'Skills' },
  ],
} as const
