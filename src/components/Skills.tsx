import { skillGroups } from '../data/skills'
import { Reveal } from './Reveal'

export function Skills() {
  return (
    <section id="skills">
      <Reveal className="eyebrow">Habilidades</Reveal>
      <Reveal as="h2">Do sensor ao modelo, do banco à interface.</Reveal>
      <div className="skills">
        {skillGroups.map((group) => (
          <Reveal key={group.title} className="skill">
            <h4>{group.title}</h4>
            <div>
              {group.items.map((item) => (
                <span className="chip" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
