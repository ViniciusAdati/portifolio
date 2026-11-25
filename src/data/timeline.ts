export interface TimelineItem {
  when: string
  title: string
  text: string
}

export const timeline: TimelineItem[] = [
  {
    when: '2021',
    title: 'Engenharia da Computação',
    text: 'Início do bacharelado, hoje nos créditos finais. Base em algoritmos, estruturas de dados, arquitetura e engenharia de software.',
  },
  {
    when: 'Out 2023',
    title: 'Bolsista → Estagiário → Analista de TI',
    text: 'Evolução dentro de uma startup, atuando em dashboards, modelagem e administração de bancos, APIs REST, integrações e automações.',
  },
  {
    when: 'Jan 2026',
    title: 'Tecnólogo em Inteligência Artificial · FIAP',
    text: 'Especialização em IA aplicada, somada à experiência prática de desenvolvimento fullstack.',
  },
]
