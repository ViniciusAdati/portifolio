import type { ProjectCardData } from '../data/projects'
import { useTilt } from '../hooks/useTilt'
import { Reveal } from './Reveal'

export function ProjectCard({ project, delay = 0 }: { project: ProjectCardData; delay?: number }) {
  const tilt = useTilt<HTMLElement>()
  const thumbClass = ['thumb', project.variant === 'light' ? 'light' : '', project.variant === 'brand' ? 'brand' : '']
    .filter(Boolean)
    .join(' ')

  return (
    // O Reveal fica por fora e o card (com a inclinação 3D) por dentro,
    // porque os dois usam `transform` e brigariam no mesmo elemento.
    <Reveal className="card-wrap" delay={delay}>
      <article className="card" ref={tilt}>
        <div className={thumbClass}>
          {project.image ? (
            <img src={project.image} alt={project.imageAlt ?? ''} loading="lazy" />
          ) : (
            <span>{project.brandText}</span>
          )}
        </div>
        <span className="tag">{project.tag}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        {project.stat && (
          <div className="stat">
            <b>{project.stat.value}</b>
            <span>{project.stat.label}</span>
          </div>
        )}
        <div className="stack">{project.stack}</div>
        {project.repo && (
          <a className="more" href={project.repo} target="_blank" rel="noopener noreferrer">
            Ver código →
          </a>
        )}
      </article>
    </Reveal>
  )
}
