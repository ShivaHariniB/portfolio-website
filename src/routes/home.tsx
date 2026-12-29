import { Navbar } from '@/components/layout/Navbar'
import { About } from '@/components/sections/About'
import { Experience } from '@/components/sections/Experience'
import { Hero } from '@/components/sections/Hero'
// import { Offer } from '@/components/sections/Offer'
import { Skills } from '@/components/sections/Skills'
import { Tools } from '@/components/sections/Tools'
import { Work } from '@/components/sections/Work'
import { useTheme } from '@/hooks/useTheme'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { Footer } from '@/components/layout/Footer'

const SPY_IDS = ['home', 'experience', 'work', 'skills', 'contact'] as const

export function meta() {
  return [
    { title: 'Harini Balakumaran | Software Engineer & Data-Driven Builder' },
    {
      name: 'description',
      content:
        "Harini Balakumaran, software engineer in Seattle. I've built sales, auction and inventory apps for web and mobile. MSIS student at UW.",
    },
  ]
}

export default function Home() {
  const { theme, toggle } = useTheme()
  const active = useScrollSpy(SPY_IDS)
  return (
    <>
      <Navbar active={active} theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Tools />
        <Experience />
        <Work />
        {/* <Offer /> */}
        <Skills />
        <About />
      </main>
      <Footer />
    </>
  )
}
