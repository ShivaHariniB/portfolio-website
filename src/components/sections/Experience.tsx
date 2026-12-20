import { Section } from '@/components/layout/Section'
import { Reveal } from '@/components/ui/Reveal'
import { Timeline } from '@/components/ui/Timeline'
import { education, experience } from '@/data/experience'
import './Experience.css'

export function Experience() {
  return (
    <Section id="experience" labelledBy="experience-title" className="experience" contained={false}>
      <h2 id="experience-title" className="sr-only">
        Experience and education
      </h2>
      <div className="container experience__columns">
        <Reveal>
          <h3 className="experience__h3">Experience</h3>
          <Timeline entries={experience} />
        </Reveal>
        <Reveal delay={120}>
          <h3 className="experience__h3">Education</h3>
          <Timeline entries={education} />
        </Reveal>
      </div>
    </Section>
  )
}
