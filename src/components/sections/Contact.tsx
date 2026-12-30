import { FiDownload } from 'react-icons/fi'
import { Button } from '@/components/ui/Button'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { logos } from '@/data/logos'
import { site } from '@/data/site'
import './Contact.css'

const LinkedInIcon = logos.LinkedIn.icon
const GitHubIcon = logos.GitHub.icon

/** The "Let's connect" block. It sits inside the About section, centered under the intro. */
export function Contact() {
  return (
    <div id="contact" className="contact">
      <SectionHeading
        id="contact-title"
        title="Your turn, say hello!"
        lead="Have an opportunity, or something cool to build together? I'd love to hear from you. I'm based in Seattle, WA."
      />
      <Reveal delay={100}>
        <div className="contact__actions">
          <Button href={`mailto:${site.email}`}>{site.email}</Button>
          <Button href={site.linkedin} variant="outline" external>
            <LinkedInIcon aria-hidden="true" style={{ color: logos.LinkedIn.color }} />
            LinkedIn
          </Button>
          <Button href={site.github} variant="outline" external>
            <GitHubIcon aria-hidden="true" />
            GitHub
          </Button>
          <Button href={site.resume} variant="outline" download>
            <FiDownload aria-hidden="true" />
            Resume (PDF)
          </Button>
        </div>
      </Reveal>
    </div>
  )
}
