import { Section } from '@/components/layout/Section'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import './Contact.css'

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <Reveal>
        <SectionHeading id="contact-title" title="Let's Connect!" align="center" reveal={false} />
      </Reveal>
    </Section>
  )
}
