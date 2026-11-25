import { useEffect, useMemo, useRef } from 'react'
import type { MouseEvent } from 'react'
import { profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { back, clamp, easeInOut, easeOut, mixRgb, seg } from '../lib/math'
import type { RGB } from '../lib/math'
import { scrollToId } from '../lib/scroll'

const LIGHT_BG: RGB = [244, 241, 234]
const DARK_BG: RGB = [12, 12, 16]
const LIGHT_FG: RGB = [20, 20, 26]
const DARK_FG: RGB = [244, 241, 234]

const LETTERS = [...profile.fullName.toUpperCase()]

/** Estrela de 5 pontas como lista de pontos SVG. */
function starPoints(cx: number, cy: number, R: number) {
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const r = i % 2 ? R * 0.4 : R
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`)
  }
  return pts.join(' ')
}

/** Estrelas do globo azul, com posições fixas (gerador pseudoaleatório determinístico). */
function buildStars() {
  let seed = 11
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  return Array.from({ length: 40 }, () => {
    const a = rnd() * Math.PI * 2
    const r = Math.sqrt(rnd()) * 160
    return starPoints(500 + Math.cos(a) * r, 350 + Math.sin(a) * r, 3 + rnd() * 4.5)
  })
}

export function Hero() {
  const reduced = useReducedMotion()
  const stars = useMemo(buildStars, [])

  const hero = useRef<HTMLElement>(null)
  const green = useRef<SVGRectElement>(null)
  const white = useRef<SVGRectElement>(null)
  const rhombus = useRef<SVGPolygonElement>(null)
  const globe = useRef<SVGGElement>(null)
  const sun = useRef<SVGCircleElement>(null)
  const letters = useRef<(HTMLSpanElement | null)[]>([])
  const kana = useRef<HTMLDivElement>(null)
  const role = useRef<HTMLDivElement>(null)
  const hint = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const heroEl = hero.current
    if (!heroEl) return

    // Desenha um quadro da animação para o progresso p (0 = topo, 1 = fim da abertura).
    const render = (p: number) => {
      // 1) as duas metades entram pelos lados e se encontram no centro
      const e1 = easeInOut(seg(p, 0.04, 0.34))
      green.current?.setAttribute('width', String(500 * e1))
      white.current?.setAttribute('x', String(1000 - 500 * e1))
      white.current?.setAttribute('width', String(500 * e1))

      // 2) losango do Brasil é desenhado e depois preenchido
      rhombus.current?.setAttribute('stroke-dashoffset', String(1 - easeOut(seg(p, 0.28, 0.46))))
      rhombus.current?.setAttribute('fill-opacity', String(seg(p, 0.42, 0.52)))

      // 3) globo azul e sol vermelho crescem do mesmo centro
      const g = back(seg(p, 0.46, 0.64))
      globe.current?.setAttribute('opacity', String(seg(p, 0.46, 0.5)))
      globe.current?.setAttribute('transform', `translate(500 350) scale(${g}) translate(-500 -350)`)
      sun.current?.setAttribute('r', String(175 * g))

      // 4) nome, kana e função
      letters.current.forEach((el, i) => {
        if (!el) return
        const t = easeOut(seg(p, 0.7 + i * 0.014, 0.8 + i * 0.014))
        el.style.opacity = String(t)
        el.style.transform = `translateY(${(1 - t) * 40}px)`
        el.style.filter = `blur(${(1 - t) * 8}px)`
      })
      if (kana.current) kana.current.style.opacity = String(easeOut(seg(p, 0.8, 0.88)))
      if (role.current) role.current.style.opacity = String(easeOut(seg(p, 0.84, 0.92)))
      if (hint.current) hint.current.style.opacity = String(1 - seg(p, 0, 0.05))

      // 5) fundo claro -> escuro, continua no resto do site
      const m = easeInOut(seg(p, 0.9, 1))
      heroEl.style.background = mixRgb(LIGHT_BG, DARK_BG, m)
      heroEl.style.color = mixRgb(LIGHT_FG, DARK_FG, m)
    }

    if (reduced) {
      render(1)
      return
    }

    let cur = 0
    let raf = 0
    const target = () => clamp(scrollY / (heroEl.offsetHeight - innerHeight))
    const loop = () => {
      const t = target()
      cur += (t - cur) * 0.12 // suaviza o movimento
      if (Math.abs(t - cur) < 0.0005) cur = t
      render(cur)
      raf = requestAnimationFrame(loop)
    }
    loop()
    return () => cancelAnimationFrame(raf)
  }, [reduced])

  const skip = (e: MouseEvent) => {
    e.preventDefault()
    scrollToId('sobre', reduced)
  }

  return (
    <header className="hero" id="hero" ref={hero}>
      <div className="stage" id="top">
        <a className="skip" href="#sobre" onClick={skip}>
          Pular
        </a>

        {/* Bandeira: metade Brasil | metade Japão */}
        <svg id="flag" viewBox="0 0 1000 700" role="img" aria-label="Bandeira dividida ao meio: metade do Brasil e metade do Japão">
          <defs>
            <clipPath id="outer"><rect width="1000" height="700" rx="6" /></clipPath>
            <clipPath id="left"><rect x="0" y="0" width="500" height="700" /></clipPath>
            <clipPath id="right"><rect x="500" y="0" width="500" height="700" /></clipPath>
            <clipPath id="bc"><circle cx="500" cy="350" r="175" /></clipPath>
            <path id="bandPath" d="M322 275 C450 285 560 310 690 385" />
          </defs>

          <g clipPath="url(#outer)">
            {/* metade Brasil */}
            <g clipPath="url(#left)">
              <rect ref={green} x="0" y="0" width="0" height="700" fill="#009c3b" />
              <polygon
                ref={rhombus}
                points="85,350 500,85 915,350 500,615"
                fill="#ffdf00"
                fillOpacity="0"
                stroke="#ffdf00"
                strokeWidth="8"
                strokeLinejoin="round"
                pathLength={1}
                strokeDasharray="1"
                strokeDashoffset="1"
              />
              <g ref={globe} opacity="0">
                <g clipPath="url(#bc)">
                  <circle cx="500" cy="350" r="175" fill="#002776" />
                  <g fill="#fff">
                    {stars.map((pts, i) => (
                      <polygon key={i} points={pts} />
                    ))}
                  </g>
                  <path d="M322 275 C450 285 560 310 690 385" fill="none" stroke="#fff" strokeWidth="40" />
                  <text fontFamily="Inter, Arial, sans-serif" fontWeight="700" fontSize="25" letterSpacing="2.2" fill="#009c3b">
                    <textPath href="#bandPath" startOffset="34">ORDEM E PROGRESSO</textPath>
                  </text>
                </g>
              </g>
            </g>

            {/* metade Japão */}
            <g clipPath="url(#right)">
              <rect ref={white} x="1000" y="0" width="0" height="700" fill="#ffffff" />
              <circle ref={sun} cx="500" cy="350" r="0" fill="#e8323c" />
            </g>
          </g>
          <rect x="0.5" y="0.5" width="999" height="699" rx="6" fill="none" stroke="#00000022" />
        </svg>

        <div className="title">
          <h1 className="name" aria-label={profile.fullName}>
            {LETTERS.map((ch, i) => (
              <span
                key={i}
                className={ch === ' ' ? 'sp' : undefined}
                ref={(el) => {
                  letters.current[i] = el
                }}
                aria-hidden="true"
              >
                {ch === ' ' ? ' ' : ch}
              </span>
            ))}
          </h1>
          <div className="kana" ref={kana}>{profile.kana}</div>
          <div className="role" ref={role}>{profile.role}</div>
        </div>

        <div className="hint" ref={hint}>
          <span>role para baixo</span>
          <i />
        </div>
      </div>
    </header>
  )
}
