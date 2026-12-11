import { useState } from 'react'
import { areas, featured, projectCards } from '../data/projects'
import type { Area } from '../data/projects'
import { profile } from '../data/profile'
import { FeaturedProject } from './FeaturedProject'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'

export function Projects() {
  const [area, setArea] = useState<Area | 'todos'>('todos')
  const visible = area === 'todos' ? projectCards : projectCards.filter((p) => p.area === area)

  return (
    <section id="projetos">
      <Reveal className="eyebrow">Projetos</Reveal>
      <Reveal as="h2">IA, dados, software e IoT — na prática.</Reveal>

      <FeaturedProject project={featured} />

      <div className="filters" role="tablist" aria-label="Filtrar projetos por área">
        {areas.map((a) => {
          const count = a.id === 'todos' ? projectCards.length : projectCards.filter((p) => p.area === a.id).length
          return (
            <button
              key={a.id}
              type="button"
              role="tab"
              aria-selected={area === a.id}
              className={area === a.id ? 'filter active' : 'filter'}
              onClick={() => setArea(a.id)}
            >
              {a.label} <small>{count}</small>
            </button>
          )
        })}
      </div>

      <div className="grid" key={area}>
        {visible.map((p, i) => (
          <ProjectCard key={p.id} project={p} delay={(i % 2) * 100} />
        ))}
      </div>

      <Reveal className="all-projects">
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
          Ver todos os projetos no GitHub
        </a>
      </Reveal>
    </section>
  )
}
