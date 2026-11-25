import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="sobre">
      <Reveal className="eyebrow">Sobre mim</Reveal>
      <Reveal as="h2">Engenharia de software com especialização em IA aplicada.</Reveal>
      <Reveal as="p" className="lead">
        Sou <b>Analista de TI Fullstack</b>, cursando os créditos finais do{' '}
        <b>Bacharelado em Engenharia da Computação</b> (início em 2021) e, desde janeiro de 2026, também{' '}
        <b>Tecnólogo em Inteligência Artificial pela FIAP</b> — uma combinação que une base sólida de engenharia de
        software a especialização em IA aplicada.
      </Reveal>
      <Reveal as="p" className="lead">
        Minha trajetória começou em outubro de 2023, como bolsista, evoluiu para estágio e hoje atuo como Analista de
        TI. Por fazer parte de uma startup, passei por praticamente todas as camadas do desenvolvimento:{' '}
        <b>dashboards, modelagem e administração de banco de dados, APIs REST, integração de sistemas e automações</b>{' '}
        — o que me deu uma visão ampla de como um produto de software funciona de ponta a ponta.
      </Reveal>
      <Reveal as="p" className="lead">
        No backend trabalho com <b>NestJS e Python</b>; no frontend, com <b>React e TypeScript</b>. Também tenho
        projetos autorais em Jupyter Notebook, R e Python e experiência com C++ para comunicação entre ESP32 e
        aplicações web.
      </Reveal>
      <Reveal className="avail">
        <i /> Disponível para novas oportunidades
      </Reveal>
    </section>
  )
}
