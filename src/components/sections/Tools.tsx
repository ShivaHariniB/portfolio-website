import type { CSSProperties } from 'react'
import { Section } from '@/components/layout/Section'
import { Card } from '@/components/ui/Card'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { logos } from '@/data/logos'
import { tools } from '@/data/tools'
import './Tools.css'

export function Tools() {
  return (
    <Section className="tools" labelledBy="tools-title" contained={false}>
      <div className="container">
        {/* <SectionHeading id="tools-title" title="Tools & Platforms" spaced /> */}
      </div>
      <div className="tools__viewport">
        <ul className="tools__track">
          {/* The list is rendered twice so the loop is seamless. */}
          {[...tools, ...tools].map((name, i) => {
            const logo = logos[name]
            return (
              <Card
                as="li"
                radius="lg"
                interactive
                key={`${name}-${i}`}
                className="tools__tile"
                aria-hidden={i >= tools.length ? true : undefined}
                style={
                  {
                    '--tool-color': logo.color,
                    '--tool-color-light': logo.lightColor ?? logo.color,
                  } as CSSProperties
                }
              >
                <logo.icon className="tools__icon" aria-hidden="true" />
                <span>{logo.label ?? name}</span>
              </Card>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
