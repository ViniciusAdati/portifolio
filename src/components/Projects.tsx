import { featured, projectCards } from '../data/projects'
import { profile } from '../data/profile'
import { FeaturedProject } from './FeaturedProject'
import { ProjectCard } from './ProjectCard'
import { Reveal } from './Reveal'

export function Projects() {
  return (
    <section id="projetos">
      <Reveal className="eyebrow">Projetos</Reveal>
      <Reveal as="h2">Visão computacional, IoT e compiladores — na prática.</Reveal>

      <FeaturedProject project={featured} />

      <div className="grid">
        {projectCards.map((p, i) => (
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
