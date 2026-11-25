import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../hooks/useReducedMotion'

/** Brilho suave que segue o cursor (só em dispositivos com mouse). */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const el = ref.current
    if (!el || reduced || !window.matchMedia('(hover:hover)').matches) return

    let gx = innerWidth / 2
    let gy = innerHeight / 2
    let tx = gx
    let ty = gy
    let raf = 0

    const onMove = (e: MouseEvent) => {
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = '1'
    }
    const follow = () => {
      gx += (tx - gx) * 0.12
      gy += (ty - gy) * 0.12
      el.style.transform = `translate(${gx}px,${gy}px)`
      raf = requestAnimationFrame(follow)
    }

    addEventListener('mousemove', onMove)
    follow()
    return () => {
      removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  return <div id="glow" ref={ref} />
}
