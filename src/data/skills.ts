export interface SkillGroup {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'Frontend', items: ['React', 'TypeScript', 'Redux'] },
  { title: 'Backend', items: ['NestJS', 'Node.js'] },
  { title: 'Dados & IA', items: ['Python'] },
  { title: 'Modelagem & Dados', items: ['PostgreSQL', 'MySQL'] },
  { title: 'Docker & AWS', items: ['Docker'] },
  { title: 'Infra', items: ['Linux'] },
]
