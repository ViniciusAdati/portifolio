import { timeline } from '../data/timeline'
import { Reveal } from './Reveal'

export function Timeline() {
  return (
    <section id="trajetoria">
      <Reveal className="eyebrow">Trajetória</Reveal>
      <Reveal as="h2">Do primeiro estágio à visão de ponta a ponta.</Reveal>
      <div className="timeline">
        {timeline.map((item) => (
          <Reveal key={item.when} className="tl">
            <time>{item.when}</time>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
