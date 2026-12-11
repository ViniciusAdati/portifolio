import { profile } from '../data/profile'
import { Reveal } from './Reveal'

export function Contact() {
  return (
    <section className="contact" id="contato">
      <Reveal className="eyebrow center">Contato</Reveal>
      <Reveal as="h2">Vamos construir algo juntos?</Reveal>
      <Reveal as="p" className="lead">
        Aberto a vagas em IA e machine learning, dados e análise, desenvolvimento de software e IoT.
      </Reveal>
      <Reveal className="links">
        <a className="btn primary" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
          Conectar no LinkedIn
        </a>
        <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <a className="btn" href={`mailto:${profile.email}`}>
          E-mail
        </a>
      </Reveal>
      <Reveal as="p" className="mail">
        {profile.email}
      </Reveal>
    </section>
  )
}
