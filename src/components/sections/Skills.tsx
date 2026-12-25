import type { CSSProperties } from 'react'
import { Section } from '@/components/layout/Section'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { logos } from '@/data/logos'
import { skillGroups } from '@/data/skills'
import './Skills.css'

export function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading id="skills-title" title="Skills" spaced />
      <div className="skills__rows">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 100}>
            <div className="skills__row">
              <h3 className="skills__group-title">{group.title}</h3>
              <ul className="skills__list">
                {group.items.map((item) => {
                  const logo = logos[item]
                  return (
                    <li
                      key={item}
                      className="skills__item"
                      style={
                        logo
                          ? ({
                              '--logo': logo.color,
                              '--logo-light': logo.lightColor ?? logo.color,
                            } as CSSProperties)
                          : undefined
                      }
                    >
                      {logo ? (
                        <logo.icon className="skills__logo" aria-hidden="true" />
                      ) : (
                        <span className="skills__dot" aria-hidden="true" />
                      )}
                      {item}
                    </li>
                  )
                })}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
