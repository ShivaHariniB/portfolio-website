import type { CSSProperties } from 'react'
import { Button } from '@/components/ui/Button'
import { SocialLinks } from '@/components/ui/SocialLinks'
import { site } from '@/data/site'
import './Hero.css'

const DOT_COUNT = 40

/** Small seeded random generator, so the dots are the same on every render. */
function seededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Each dot gets a size, spot, opacity, drift path and timing of its own.
const DOTS = (() => {
  const random = seededRandom(7)
  const offset = () => `${((random() - 0.5) * 30).toFixed(1)}px`
  return Array.from({ length: DOT_COUNT }, () => ({
    left: `${(random() * 100).toFixed(2)}%`,
    top: `${(random() * 100).toFixed(2)}%`,
    size: `${(random() * 10 + 2).toFixed(1)}px`,
    opacity: (random() * 0.4 + 0.2).toFixed(2),
    duration: `${(random() * 3 + 4).toFixed(2)}s`,
    delay: `${(random() * 2).toFixed(2)}s`,
    x: [offset(), offset(), offset(), offset()],
    y: [offset(), offset(), offset(), offset()],
  }))
})()

export function Hero() {
  const [first, second] = site.heroTitle

  return (
    <section id="home" className="hero">
      <div className="hero__dots" aria-hidden="true">
        {DOTS.map((d, i) => (
          <span
            key={i}
            style={
              {
                left: d.left,
                top: d.top,
                width: d.size,
                height: d.size,
                '--dot-opacity': d.opacity,
                '--dot-duration': d.duration,
                '--dot-delay': d.delay,
                '--x1': d.x[0],
                '--x2': d.x[1],
                '--x3': d.x[2],
                '--x4': d.x[3],
                '--y1': d.y[0],
                '--y2': d.y[1],
                '--y3': d.y[2],
                '--y4': d.y[3],
              } as CSSProperties
            }
          />
        ))}
      </div>

      <div className="hero__copy">
        <h1 className="hero__title">
          <span>{first}</span>
          <span className="hero__title-accent">{second}</span>
        </h1>
        <p className="hero__lead">{site.heroLead}</p>
        <p className="hero__text text-muted">{site.heroText}</p>
        <div className="hero__actions">
          <div className="hero__buttons">
            <Button href="#experience" arrow>
              View Experience
            </Button>
            <Button href={site.resume} variant="outline" download>
              Download Resume
            </Button>
          </div>
          <SocialLinks />
        </div>
        <p className="hero__status text-muted">{site.heroStatus}</p>
      </div>

      <div className="hero__media">
        <picture>
          <source
            type="image/avif"
            srcSet={site.heroPhoto.sources.avif}
            sizes="(max-width: 900px) 78vw, 44vw"
          />
          <source
            type="image/webp"
            srcSet={site.heroPhoto.sources.webp}
            sizes="(max-width: 900px) 78vw, 44vw"
          />
          <img
            className="hero__photo"
            src={site.heroPhoto.img.src}
            width={site.heroPhoto.img.w}
            height={site.heroPhoto.img.h}
            alt={site.name}
            fetchPriority="high"
          />
        </picture>
      </div>
    </section>
  )
}
