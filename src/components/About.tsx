import { Reveal } from './Reveal'

export function About() {
  return (
    <section id="sobre">
      <Reveal className="eyebrow">Sobre mim</Reveal>
      <Reveal as="h2">Tecnologia de ponta a ponta: software, dados e IA aplicada.</Reveal>
      <Reveal as="p" className="lead">
        Sou <b>Analista de TI</b>, cursando os créditos finais do{' '}
        <b>Bacharelado em Engenharia da Computação</b> (início em 2021) e, desde janeiro de 2026, também{' '}
        <b>Tecnólogo em Inteligência Artificial pela FIAP</b>. Gosto de problemas que atravessam áreas: do dado bruto
        ao modelo, do sensor ao painel, da API à tela.
      </Reveal>
      <Reveal as="p" className="lead">
        Minha trajetória começou em outubro de 2023, como bolsista, evoluiu para estágio e hoje atuo como Analista de
        TI em uma startup. Lá passei por praticamente todas as camadas de um produto:{' '}
        <b>dashboards, modelagem e administração de banco de dados, APIs REST, integração de sistemas e automações</b>.
      </Reveal>
      <Reveal as="p" className="lead">
        Nos projetos acadêmicos e pessoais trabalho com <b>machine learning e visão computacional</b> (scikit-learn,
        TensorFlow, OpenCV), <b>análise de dados</b> em Python e R, <b>IoT</b> com ESP32 e{' '}
        <b>desenvolvimento web</b> com React, TypeScript e Node.js.
      </Reveal>
      <Reveal className="avail">
        <i /> Disponível para oportunidades em IA, dados e desenvolvimento
      </Reveal>
    </section>
  )
}
