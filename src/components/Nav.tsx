import { useEffect, useState } from 'react'
import type { MouseEvent } from 'react'
import { navLinks, profile } from '../data/profile'
import { useReducedMotion } from '../hooks/useReducedMotion'
import { scrollToId } from '../lib/scroll'

/** Menu fixo: aparece só depois que a abertura com a bandeira termina. */
export function Nav() {
  const reduced = useReducedMotion()
  const [show, setShow] = useState(false)

  useEffect(() => {
    const update = () => {
      const hero = document.getElementById('hero')
      if (!hero) return
      setShow(reduced || scrollY > hero.offsetHeight - innerHeight - 40)
    }
    update()
    addEventListener('scroll', update, { passive: true })
    addEventListener('resize', update)
    return () => {
      removeEventListener('scroll', update)
      removeEventListener('resize', update)
    }
  }, [reduced])

  const go = (id: string) => (e: MouseEvent) => {
    e.preventDefault()
    scrollToId(id, reduced)
  }

  return (
    <nav id="nav" className={show ? 'show' : ''}>
      <a className="brand" href="#top" onClick={go('top')}>
        VA
      </a>
      <ul>
        {navLinks.map((l) => (
          <li key={l.id}>
            <a href={`#${l.id}`} onClick={go(l.id)}>
              {l.label}
            </a>
          </li>
        ))}
      </ul>
      <a className="cta" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
        LinkedIn
      </a>
    </nav>
  )
}
