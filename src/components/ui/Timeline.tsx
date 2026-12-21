import type { TimelineEntry } from '@/types'
import { useScrollProgress } from '@/hooks/useScrollProgress'
import { cx } from '@/utils/cx'
import { Card } from './Card'
import { Reveal } from './Reveal'
import './Timeline.css'

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  // The line is drawn downward as the list scrolls into view.
  const ref = useScrollProgress<HTMLOListElement>()

  return (
    <ol ref={ref} className="timeline">
      {entries.map((entry) => (
        <li key={entry.id} className={cx('timeline__item', `timeline__item--${entry.kind}`)}>
          <p className="timeline__year">{entry.year}</p>
          <Reveal>
            <Card as="article" radius="lg" className="timeline__card">
              <p className="timeline__period">{entry.period}</p>
              <h3 className="timeline__title">{entry.title}</h3>
              <p className="timeline__org">{entry.org}</p>
              {entry.points.length > 0 && (
                <ul className="timeline__points text-muted">
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {entry.tags && (
                <ul className="timeline__tags" aria-label="Technologies">
                  {entry.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              )}
            </Card>
          </Reveal>
        </li>
      ))}
    </ol>
  )
}
