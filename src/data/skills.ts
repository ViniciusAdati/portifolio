export interface SkillGroup {
  title: string
  items: string[]
}

export const skillGroups: SkillGroup[] = [
  { title: 'IA & Machine Learning', items: ['Python', 'scikit-learn', 'TensorFlow/Keras', 'OpenCV', 'MediaPipe'] },
  { title: 'Dados & Análise', items: ['pandas', 'Jupyter', 'R', 'Plotly', 'Streamlit', 'Dashboards'] },
  { title: 'Bancos de dados', items: ['PostgreSQL', 'MySQL', 'Oracle', 'Modelagem SQL'] },
  { title: 'Backend & APIs', items: ['NestJS', 'Node.js', 'Express', 'APIs REST', 'Integrações'] },
  { title: 'Frontend', items: ['React', 'TypeScript', 'Redux'] },
  { title: 'IoT, Infra & Automação', items: ['C++ · ESP32', 'Docker', 'AWS', 'Linux', 'Automações'] },
]
