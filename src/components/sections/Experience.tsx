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
        title="Experience and education"
        lead="Eight years: B.Tech, three roles shipping web and mobile apps, now an M.S. at the University of Washington."
        spaced
      />
      <Timeline entries={career} />
    </Section>
  )
}
