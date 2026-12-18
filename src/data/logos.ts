import type { IconType } from 'react-icons'
import { FaAws, FaJava, FaHtml5, FaCss3, FaLinkedinIn } from 'react-icons/fa6'
import {
  SiAndroidstudio,
  SiApachecordova,
  SiGit,
  SiGithub,
  SiIntellijidea,
  SiJavascript,
  SiJenkins,
  SiJupyter,
  SiKotlin,
  SiMysql,
  SiPostman,
  SiPython,
  SiReact,
  SiTypescript,
  SiVite,
} from 'react-icons/si'

export interface Logo {
  icon: IconType
  /** Brand color. Omit to use the page text color (for logos that are black or white). */
  label?: string
  color?: string
  /** Darker variant used on the light theme when the brand color is too pale. */
  lightColor?: string
}

export const logos: Record<string, Logo> = {
  React: { icon: SiReact, color: '#61DAFB', lightColor: '#149ECA' },
  TypeScript: { icon: SiTypescript, color: '#3178C6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E', lightColor: '#CBB000' },
  Java: { icon: FaJava, color: '#ED8B00' },
  Kotlin: { icon: SiKotlin, color: '#7F52FF' },
  Cordova: { icon: SiApachecordova },
  Python: { icon: SiPython, color: '#4B8BBE', lightColor: '#3776AB' },
  'SQL (MySQL)': { icon: SiMysql, color: '#4F9BCB', lightColor: '#4479A1' },
  Jupyter: { icon: SiJupyter, color: '#F37626' },
  AWS: { icon: FaAws, color: '#FF9900' },
  Jenkins: { icon: SiJenkins, color: '#D24939' },
  Git: { icon: SiGit, color: '#F05032' },
  GitHub: { icon: SiGithub },
  Postman: { icon: SiPostman, color: '#FF6C37' },
  'Android Studio': { icon: SiAndroidstudio, color: '#3DDC84', lightColor: '#1FAE60' },
  'IntelliJ IDEA': { icon: SiIntellijidea, color: '#FE315D' },
  Vite: { icon: SiVite, color: '#8B8FFF', lightColor: '#646CFF' },
  HTML5: { icon: FaHtml5, color: '#E34F26' },
  CSS3: { icon: FaCss3, color: '#1572B6' },
  LinkedIn: { icon: FaLinkedinIn, color: '#0A66C2' },
}
