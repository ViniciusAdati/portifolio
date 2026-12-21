import { useCallback, useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Props = {
  /** Cada item vira um slide. Para adicionar projetos, basta mexer em src/data/projects.ts. */
  items: ReactNode[]
  label: string
}

/**
 * Carrossel com CSS scroll-snap: o próprio navegador cuida de arrastar/deslizar.
 * Aqui só sincronizamos setas, pontinhos e teclado com a posição da rolagem.
 */
export function Carousel({ items, label }: Props) {
  const trackRef = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)

  // Quantos slides cabem de uma vez (1 no celular, 2 no computador) vem do CSS.
  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const first = track.children[0] as HTMLElement | undefined
    if (!first) return
    const perView = Math.max(1, Math.round(track.clientWidth / first.offsetWidth))
    const total = Math.max(1, Math.ceil(track.children.length / perView))
    setPages(total)
    const maxScroll = track.scrollWidth - track.clientWidth
    const atEnd = maxScroll > 0 && track.scrollLeft >= maxScroll - 4
    const current = atEnd ? total - 1 : track.scrollLeft / ((((track.children[perView] as HTMLElement | undefined)?.offsetLeft ?? first.offsetWidth) - first.offsetLeft) || 1)
    setPage(Math.min(total - 1, Math.max(0, Math.round(current))))
  }, [])

  useEffect(() => {
    measure()
    const track = trackRef.current
    if (!track) return
    const ro = new ResizeObserver(measure)
    ro.observe(track)
    return () => ro.disconnect()
  }, [measure, items.length])

  const goTo = (p: number) => {
    const track = trackRef.current
    if (!track) return
    const first = track.children[0] as HTMLElement | undefined
    if (!first) return
    const perView = Math.max(1, Math.round(track.clientWidth / first.offsetWidth))
    const target = Math.min(Math.max(p, 0), pages - 1)
    const slide = track.children[Math.min(target * perView, track.children.length - 1)] as HTMLElement
    track.scrollTo({ left: slide.offsetLeft - (track.children[0] as HTMLElement).offsetLeft, behavior: reduced ? 'auto' : 'smooth' })
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      goTo(page + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      goTo(page - 1)
    }
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carrossel" aria-label={label}>
      <ul
        ref={trackRef}
        className="carousel-track"
        tabIndex={0}
        aria-label={`${label} — use as setas do teclado para navegar`}
        onScroll={measure}
        onKeyDown={onKeyDown}
      >
        {items.map((item, i) => (
          <li key={i} className="carousel-slide">
            {item}
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" aria-label="Projetos anteriores" disabled={page === 0} onClick={() => goTo(page - 1)}>
            ←
          </button>
          <div className="carousel-dots">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={i === page ? 'dot active' : 'dot'}
                aria-label={`Ir para a página ${i + 1} de ${pages}`}
                aria-current={i === page ? 'true' : undefined}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
          <button type="button" className="carousel-btn" aria-label="Próximos projetos" disabled={page === pages - 1} onClick={() => goTo(page + 1)}>
            →
          </button>
        </div>
      )}
    </div>
  )
}
