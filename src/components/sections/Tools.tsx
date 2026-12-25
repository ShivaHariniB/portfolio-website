import type { CSSProperties } from 'react'
import { Section } from '@/components/layout/Section'
import { Card } from '@/components/ui/Card'
import { logos } from '@/data/logos'
import { tools } from '@/data/tools'
import './Tools.css'

export function Tools() {
  return (
    <Section className="tools" contained={false}>
      <div className="tools__viewport">
        <ul className="tools__track" aria-label="Tools and platforms">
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
