import { useCallback, useLayoutEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

type Props = {
  /** Cada item vira um slide. Para adicionar projetos, basta mexer em src/data/projects.ts. */
  items: ReactNode[]
  label: string
}

/** Máximo de cards por vez conforme a largura disponível do carrossel. */
function maxPerView(width: number) {
  if (width < 600) return 1
  if (width < 980) return 2
  return 3
}

/**
 * Maior n (até `max`) que não deixa um card sozinho na última página:
 * divisão exata, ou sobra de pelo menos 2; senão reduz n.
 */
export function choosePerView(count: number, max: number) {
  if (count <= max) return Math.max(1, count)
  for (let n = max; n > 1; n--) {
    const rest = count % n
    if (rest === 0 || rest >= 2) return n
  }
  return 1
}

/**
 * Carrossel com CSS scroll-snap: o navegador cuida de arrastar/deslizar.
 * Aqui sincronizamos setas, pontinhos, teclado e o loop com a posição da rolagem.
 */
export function Carousel({ items, label }: Props) {
  const trackRef = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()
  const [page, setPage] = useState(0)
  const [perView, setPerView] = useState(1)
  const firstIdx = useRef(0) // primeiro card visível, para não "pular" ao redimensionar
  const touchX = useRef<number | null>(null)
  const count = items.length
  const pages = Math.max(1, Math.ceil(count / perView))

  const stride = () => {
    const c = trackRef.current?.children
    if (!c || !c[0]) return 1
    return c[1] ? (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft : (c[0] as HTMLElement).offsetWidth
  }

  const sync = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const s = stride() || 1
    const idx = Math.round(track.scrollLeft / s)
    firstIdx.current = idx
    const max = track.scrollWidth - track.clientWidth
    const atEnd = max > 4 && track.scrollLeft >= max - 4
    const total = Math.max(1, Math.ceil(count / perView))
    setPage(atEnd ? total - 1 : Math.min(total - 1, Math.floor(idx / perView + 0.5)))
  }, [count, perView])

  // Recalcula quantos cards cabem (largura + quantidade de projetos) antes de pintar.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const apply = () => {
      const n = choosePerView(count, maxPerView(track.clientWidth))
      setPerView((old) => (old === n ? old : n))
    }
    apply()
    const ro = new ResizeObserver(apply)
    ro.observe(track)
    return () => ro.disconnect()
  }, [count])

  // Quando n muda, mantém no início da página que contém o card que já estava à vista.
  useLayoutEffect(() => {
    const track = trackRef.current
    if (!track) return
    const start = Math.floor(firstIdx.current / perView) * perView
    track.scrollTo({ left: start * stride(), behavior: 'auto' })
    sync()
  }, [perView, sync])

  const goTo = (p: number) => {
    const track = trackRef.current
    if (!track) return
    const target = ((p % pages) + pages) % pages // loop
    track.scrollTo({ left: target * perView * stride(), behavior: reduced ? 'auto' : 'smooth' })
    if (reduced) setPage(target)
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

  // Deslizar além da borda (sem rolagem possível) dá a volta no loop.
  const onTouchEnd = (e: React.TouchEvent) => {
    const track = trackRef.current
    const x0 = touchX.current
    touchX.current = null
    if (!track || x0 === null || pages < 2) return
    const dx = e.changedTouches[0].clientX - x0
    const max = track.scrollWidth - track.clientWidth
    if (dx < -50 && track.scrollLeft >= max - 4) goTo(0)
    else if (dx > 50 && track.scrollLeft <= 4) goTo(pages - 1)
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carrossel" aria-label={label}>
      <ul
        ref={trackRef}
        className="carousel-track"
        style={{ ['--n' as string]: perView }}
        tabIndex={0}
        aria-label={`${label} — use as setas do teclado para navegar`}
        onScroll={sync}
        onKeyDown={onKeyDown}
        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
        onTouchEnd={onTouchEnd}
      >
        {items.map((item, i) => (
          <li key={i} className="carousel-slide">
            {item}
          </li>
        ))}
      </ul>

      {pages > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" aria-label="Projetos anteriores" onClick={() => goTo(page - 1)}>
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
          <button type="button" className="carousel-btn" aria-label="Próximos projetos" onClick={() => goTo(page + 1)}>
            →
          </button>
        </div>
      )}
    </div>
  )
}
