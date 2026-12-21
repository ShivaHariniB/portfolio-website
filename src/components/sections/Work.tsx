import { Section } from '@/components/layout/Section'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { projects } from '@/data/projects'
import { cx } from '@/utils/cx'
import './Work.css'

export function Work() {
  return (
    <Section id="work" labelledBy="work-title">
      <SectionHeading
        id="work-title"
        title="Latest Work"
        lead="Projects I'm building, added here one by one as they ship."
        spaced
      />

      <ul className="work__grid">
        {projects.map((project, i) => (
          <li key={project.id}>
            <Reveal delay={i * 90} className="work__reveal">
              <Card as="article" interactive className="work-card">
                <div className="work-card__media">
                  {project.image && (
                    <img
                      className={cx('work-card__shot', project.imageDark && 'work-card__shot--light')}
                      src={project.image}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  {project.imageDark && (
                    <img
                      className="work-card__shot work-card__shot--dark"
                      src={project.imageDark}
                      alt=""
                      loading="lazy"
                    />
                  )}
                  <span className="work-card__soon">
                    {project.status === 'live' ? 'Live project' : 'Coming soon'}
                  </span>
                </div>
                <div className="work-card__body">
                  <div>
                    <h3 className="card-title">{project.title}</h3>
                    <p className="work-card__sub">{project.subtitle}</p>
                  </div>
                  {project.description && <p className="work-card__lead">{project.description}</p>}
                  {project.highlights && (
                    <ul className="work-card__points text-muted">
                      {project.highlights.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  )}
                  {project.tech && <p className="work-card__tech">{project.tech.join(' · ')}</p>}
                  {(project.repo || project.href) && (
                    <div className="work-card__links">
                      {project.repo && (
                        <Button href={project.repo} variant="outline" arrow external>
                          View code
                        </Button>
                      )}
                      {project.status === 'live' && project.href && (
                        <Button href={project.href} variant="outline" arrow external>
                          View
                        </Button>
                      )}
                    </div>
                  )}
                </div>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
