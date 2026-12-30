import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Timeline } from '@/components/ui/Timeline'
import { career } from '@/data/experience'
import './Experience.css'

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title" className="experience">
      <SectionHeading
        id="experience-title"
        title="Experience and Education"
        lead="I'm doing my M.S. in Information Systems at the University of Washington. Before that, I built web and mobile apps for three years, after a B.Tech in IT."
        spaced
      />
      <Timeline entries={career} />
    </Section>
  )
}
