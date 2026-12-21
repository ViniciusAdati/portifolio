import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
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

const DRAG_START = 6 // px até considerar que é arrasto (e não um clique)
const SWIPE_RATIO = 0.2 // fração da largura para trocar de página
const SWIPE_SPEED = 0.45 // px/ms: um "flick" rápido também troca

/**
 * Carrossel por transform: setas, pontinhos, teclado e arrasto (mouse/toque)
 * usam a mesma animação suave; o loop faz um fade curto em vez de rolar tudo.
 */
export function Carousel({ items, label }: Props) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLUListElement>(null)
  const reduced = useReducedMotion()
  const count = items.length

  const [perView, setPerView] = useState(1)
  const [page, setPage] = useState(0)
  const [stride, setStride] = useState(0)
  const [drag, setDrag] = useState<number | null>(null) // deslocamento em px durante o arrasto
  const [fade, setFade] = useState(false)
  const [instant, setInstant] = useState(false)

  const pages = Math.max(1, Math.ceil(count / perView))
  const firstIdx = useRef(0)
  const prevN = useRef(perView)
  const busy = useRef(false)
  const gesture = useRef<{ x: number; t: number; id: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)

  const measure = useCallback(() => {
    const vp = viewportRef.current
    const track = trackRef.current
    if (!vp || !track) return
    const n = choosePerView(count, maxPerView(vp.clientWidth))
    setPerView((old) => (old === n ? old : n))
    const c = track.children
    if (c[0]) {
      const s = c[1] ? (c[1] as HTMLElement).offsetLeft - (c[0] as HTMLElement).offsetLeft : (c[0] as HTMLElement).offsetWidth
      setStride(s)
    }
  }, [count])

  useLayoutEffect(() => {
    measure()
    const vp = viewportRef.current
    if (!vp) return
    const ro = new ResizeObserver(measure)
    ro.observe(vp)
    return () => ro.disconnect()
  }, [measure, perView])

  // Quando n muda, fica na página que contém o primeiro card que já estava à vista.
  useLayoutEffect(() => {
    if (prevN.current !== perView) {
      prevN.current = perView
      setInstant(true)
      setPage(Math.min(Math.floor(firstIdx.current / perView), Math.ceil(count / perView) - 1))
      requestAnimationFrame(() => requestAnimationFrame(() => setInstant(false)))
    }
  }, [perView, count])

  useEffect(() => {
    firstIdx.current = Math.min(page * perView, Math.max(0, count - perView))
  }, [page, perView, count])

  const go = useCallback(
    (p: number) => {
      if (busy.current || pages < 2) return
      const target = ((p % pages) + pages) % pages
      if (target === page) return
      const wraps = p < 0 || p >= pages
      if (reduced) {
        setPage(target)
      } else if (wraps) {
        // loop: fade curto, troca sem rolar tudo, fade de volta
        busy.current = true
        setFade(true)
        window.setTimeout(() => {
          setInstant(true)
          setPage(target)
          requestAnimationFrame(() =>
            requestAnimationFrame(() => {
              setInstant(false)
              setFade(false)
              window.setTimeout(() => (busy.current = false), 300)
            }),
          )
        }, 220)
      } else {
        setPage(target)
      }
    },
    [page, pages, reduced],
  )

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(page + 1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(page - 1)
    }
  }

  // --- arrastar (mouse, toque e caneta) ---
  const onPointerDown = (e: ReactPointerEvent) => {
    if (pages < 2 || (e.pointerType === 'mouse' && e.button !== 0) || busy.current) return
    gesture.current = { x: e.clientX, t: performance.now(), id: e.pointerId, moved: false }
  }
  const onPointerMove = (e: ReactPointerEvent) => {
    const g = gesture.current
    if (!g || g.id !== e.pointerId) return
    const dx = e.clientX - g.x
    if (!g.moved) {
      if (Math.abs(dx) < DRAG_START) return
      g.moved = true
      viewportRef.current?.setPointerCapture(e.pointerId)
    }
    setDrag(dx)
  }
  const endDrag = (e: ReactPointerEvent, cancelled = false) => {
    const g = gesture.current
    if (!g || g.id !== e.pointerId) return
    gesture.current = null
    if (!g.moved) return
    suppressClick.current = true
    window.setTimeout(() => (suppressClick.current = false), 0)
    const dx = e.clientX - g.x
    const width = viewportRef.current?.clientWidth || 1
    const speed = dx / Math.max(1, performance.now() - g.t)
    let dir = 0
    if (!cancelled && (Math.abs(dx) > width * SWIPE_RATIO || Math.abs(speed) > SWIPE_SPEED)) dir = dx < 0 ? 1 : -1
    setDrag(null)
    if (dir) go(page + dir)
  }

  const lastStart = Math.min(page * perView, Math.max(0, count - perView))
  const x = -lastStart * stride + (drag ?? 0)
  const noAnim = reduced || instant || drag !== null

  return (
    <div className="carousel" role="region" aria-roledescription="carrossel" aria-label={label}>
      <div
        ref={viewportRef}
        className={`carousel-viewport${drag !== null ? ' dragging' : ''}`}
        tabIndex={0}
        aria-label={`${label} — use as setas do teclado ou arraste para navegar`}
        onKeyDown={onKeyDown}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={(e) => endDrag(e)}
        onPointerCancel={(e) => endDrag(e, true)}
        onClickCapture={(e) => {
          if (suppressClick.current) {
            e.preventDefault()
            e.stopPropagation()
          }
        }}
        onDragStart={(e) => e.preventDefault()}
      >
        <ul
          ref={trackRef}
          className="carousel-track"
          style={{
            ['--n' as string]: perView,
            transform: `translate3d(${x}px,0,0)`,
            transition: noAnim ? 'none' : undefined,
            opacity: fade ? 0 : 1,
          }}
          data-fade={fade ? 'out' : undefined}
        >
          {items.map((item, i) => (
            <li
              key={i}
              className="carousel-slide"
              {...({ inert: i < lastStart || i >= lastStart + perView ? '' : undefined } as object)}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>

      {pages > 1 && (
        <div className="carousel-controls">
          <button type="button" className="carousel-btn" aria-label="Projetos anteriores" onClick={() => go(page - 1)}>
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
                onClick={() => go(i)}
              />
            ))}
          </div>
          <button type="button" className="carousel-btn" aria-label="Próximos projetos" onClick={() => go(page + 1)}>
            →
          </button>
        </div>
      )}
    </div>
  )
}
