import { useEffect, useRef, useState } from 'react'
import type { FeaturedProject as FeaturedData } from '../data/projects'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { Reveal } from './Reveal'

/** Projeto em destaque: player de vídeo com abas de demonstração. */
export function FeaturedProject({ project }: { project: FeaturedData }) {
  const reduced = useReducedMotion()
  const video = useRef<HTMLVideoElement>(null)
  const firstRender = useRef(true)
  const [index, setIndex] = useState(0)
  const demo = project.demos[index]

  // toca só quando o vídeo está visível (economiza bateria e dados)
  useEffect(() => {
    const v = video.current
    if (!v || reduced) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {})
        else v.pause()
      },
      { threshold: 0.35 },
    )
    io.observe(v)
    return () => io.disconnect()
  }, [reduced])

  // ao trocar de aba, começa o novo vídeo
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    if (!reduced) video.current?.play().catch(() => {})
  }, [index, reduced])

  return (
    <Reveal as="article" className="feature">
      <div className="player">
        <video
          ref={video}
          src={demo.video}
          poster={demo.poster}
          muted
          loop
          playsInline
          preload="metadata"
          controls={reduced}
          aria-label="Demonstração do Touchless Desktop Controller"
        />
        <div className="demo-tabs" role="tablist" aria-label="Demonstrações">
          {project.demos.map((d, i) => (
            <button
              key={d.id}
              role="tab"
              aria-selected={i === index}
              className={i === index ? 'on' : undefined}
              onClick={() => setIndex(i)}
            >
              {d.label}
            </button>
          ))}
        </div>
        <p className="demo-cap">{demo.caption}</p>
      </div>

      <div className="info">
        <span className="tag">{project.tag}</span>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul className="feat">
          {project.bullets.map((b) => (
            <li key={b.lead}>
              <b>{b.lead}</b>
              {b.note && (
                <>
                  {' '}
                  <span className="soft">{b.note}</span>
                </>
              )}
              {b.text.startsWith(':') ? b.text : ` ${b.text}`}
            </li>
          ))}
        </ul>
        <div className="chips">
          {project.stack.map((s) => (
            <span className="chip" key={s}>
              {s}
            </span>
          ))}
        </div>
        {project.repo && (
          <a className="more" href={project.repo} target="_blank" rel="noopener noreferrer">
            Ver código no GitHub →
          </a>
        )}
      </div>
    </Reveal>
  )
}
