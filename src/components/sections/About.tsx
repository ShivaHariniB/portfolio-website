import { Section } from '@/components/layout/Section'
import { Contact } from '@/components/sections/Contact'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import './About.css'

const PARAGRAPHS = [
  "My favorite moment? Building something go from a customer's request to a working feature on their screen.",
  "I once spent two days chasing a time-zone bug on a sales screen with only one Mac device to test on. I don't give up easily.",
  "Off the clock, I'm collecting Washington hikes, with Rattlesnake Ledge, Lake 22, Franklin Falls and a couple more ticked off so far. I'm always open to suggestions for the next one.",
]

export function About() {
  return (
    <Section id="about" labelledBy="about-title" containerClassName="about">
      <Reveal>
        <SectionHeading id="about-title" title="About Me" align="start" accent reveal={false} />
        {PARAGRAPHS.map((paragraph) => (
          <p key={paragraph} className="about__text text-lead">
            {paragraph}
          </p>
        ))}
      </Reveal>

      <Reveal delay={120} className="about__media">
        <picture>
          <source
            type="image/avif"
            srcSet={site.aboutPhoto.sources.avif}
            sizes="(max-width: 860px) 16rem, 30rem"
          />
          <source
            type="image/webp"
            srcSet={site.aboutPhoto.sources.webp}
            sizes="(max-width: 860px) 16rem, 30rem"
          />
          <img
            className="about__photo"
            src={site.aboutPhoto.img.src}
            width={site.aboutPhoto.img.w}
            height={site.aboutPhoto.img.h}
            alt={site.name}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </Reveal>

      <Contact />
    </Section>
  )
}
