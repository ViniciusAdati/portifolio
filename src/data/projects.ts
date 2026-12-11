import laserVideo from '../assets/media/touchless-laser.mp4'
import laserPoster from '../assets/media/touchless-laser.jpg'
import atalhosVideo from '../assets/media/touchless-atalhos.mp4'
import atalhosPoster from '../assets/media/touchless-atalhos.jpg'
import slidesVideo from '../assets/media/touchless-slides.mp4'
import slidesPoster from '../assets/media/touchless-slides.jpg'
import vozVideo from '../assets/media/touchless-voz.mp4'
import vozPoster from '../assets/media/touchless-voz.jpg'
import cnnImg from '../assets/media/cnn-curvas.png'
import farmtechImg from '../assets/media/farmtech-circuito.png'
import portugolImg from '../assets/media/portugol.png'
import seboImg from '../assets/media/sebo-inicio.jpg'
import safraImg from '../assets/media/safra-culturas.png'
import internetImg from '../assets/media/internet-3d.jpg'
import { profile } from './profile'

const repo = (name: string) => `${profile.github}/${name}`

export interface Demo {
  id: string
  label: string
  caption: string
  video: string
  poster: string
}

export interface FeaturedProject {
  tag: string
  title: string
  summary: string
  bullets: { lead: string; note?: string; text: string }[]
  stack: string[]
  /** Sem repositório público: o link não aparece. */
  repo?: string
  demos: Demo[]
}

export type Area = 'ia' | 'software' | 'iot'

export const areas: { id: Area | 'todos'; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'ia', label: 'IA & Dados' },
  { id: 'software', label: 'Software' },
  { id: 'iot', label: 'IoT' },
]

export interface ProjectCardData {
  id: string
  tag: string
  title: string
  description: string
  image?: string
  imageAlt?: string
  /** 'light' = fundo branco (gráficos); 'brand' = capa gráfica sem imagem */
  variant?: 'dark' | 'light' | 'brand'
  brandText?: string
  stat?: { value: string; label: string }
  stack: string
  repo?: string
  area: Area
}

export const featured: FeaturedProject = {
  tag: 'Visão computacional · Python',
  title: 'Touchless Desktop Controller',
  summary:
    'Controle do computador sem encostar no mouse. A webcam rastreia as duas mãos em tempo real e traduz gestos e voz em ações para apresentações e documentos.',
  bullets: [
    {
      lead: 'Mão direita:',
      text: 'mouse aéreo com laser pointer e “tapa” no ar para trocar de slide, com trava de segurança que só ativa com o PowerPoint em foco.',
    },
    {
      lead: 'Mão esquerda:',
      text: 'o sinal de OK “arma” o sistema; o gesto só dispara depois de estável por vários frames seguidos, para evitar acionamentos acidentais.',
    },
    {
      lead: 'Voz + OCR',
      note: '(protótipo)',
      text: ': reconhecimento de fala em pt-BR e leitura da tela com Tesseract para um marca-texto digital.',
    },
  ],
  stack: ['Python', 'OpenCV', 'MediaPipe', 'PyAutoGUI', 'Tesseract OCR', 'SpeechRecognition'],
  demos: [
    {
      id: 'laser',
      label: 'Laser pointer',
      caption: 'Mão direita: o dedo indicador vira um laser pointer, com suavização do movimento.',
      video: laserVideo,
      poster: laserPoster,
    },
    {
      id: 'atalhos',
      label: 'Atalhos por gesto',
      caption: 'Mão esquerda: o sinal de OK arma o sistema e um gesto sustentado abre o Docs ou o PowerPoint.',
      video: atalhosVideo,
      poster: atalhosPoster,
    },
    {
      id: 'slides',
      label: 'Slides por voz',
      caption: 'Sinal de OK abre uma janela de escuta de 2 s: dizer “próximo” ou “voltar” passa os slides.',
      video: slidesVideo,
      poster: slidesPoster,
    },
    {
      id: 'voz',
      label: 'Marca-texto por voz',
      caption: 'Voz + OCR: a fala é transcrita, o texto é localizado na tela e o trecho é grifado.',
      video: vozVideo,
      poster: vozPoster,
    },
  ],
}

export const projectCards: ProjectCardData[] = [
  {
    id: 'safra',
    area: 'ia',
    tag: 'Machine Learning · FIAP',
    title: 'Previsão de cultura agrícola',
    description:
      'Recomenda a cultura ideal para o solo a partir de nitrogênio, fósforo, potássio, pH, temperatura, umidade e chuva. Análise exploratória completa e comparação de 5 modelos de classificação em 2.200 registros de 22 culturas.',
    image: safraImg,
    imageAlt: 'Distribuição das 22 culturas no conjunto de dados',
    variant: 'light',
    stat: { value: '99,32%', label: 'de acurácia no teste com Random Forest' },
    stack: 'Python · pandas · scikit-learn · Seaborn',
    repo: repo('agro-crop-prediction-ml'),
  },
  {
    id: 'cnn',
    area: 'ia',
    tag: 'Deep Learning · Visão computacional',
    title: 'Classificação de embalagens com CNN',
    description:
      'CNN em TensorFlow/Keras que classifica 6 materiais (vidro marrom, verde e branco, metal, plástico e papelão). Compara o treino com e sem data augmentation e testa em fotos reais tiradas por mim.',
    image: cnnImg,
    imageAlt: 'Curvas de acurácia e perda do modelo com data augmentation',
    variant: 'light',
    stat: { value: '50% → 66,7%', label: 'acerto nas fotos reais, sem → com data augmentation' },
    stack: 'Python · TensorFlow/Keras · scikit-learn · Pillow',
    repo: repo('classificacao-embalagens-cnn'),
  },
  {
    id: 'sebo',
    area: 'software',
    tag: 'Fullstack · Web',
    title: 'SEBO Online',
    description:
      'Plataforma de troca de livros: estante pessoal, busca de edições nas APIs do Google Books e Open Library, lista de desejos e chat em tempo real entre leitores. Login com JWT e ambiente completo em Docker.',
    image: seboImg,
    imageAlt: 'Tela inicial do SEBO Online com resumo e livros recentes',
    stack: 'React · TypeScript · Express · Socket.IO · MySQL · Docker',
    repo: repo('sebo-online-book-exchange'),
  },
  {
    id: 'internet',
    area: 'ia',
    tag: 'Análise de dados · Web scraping',
    title: 'Uso global da internet',
    description:
      'Coleta tabelas públicas da Wikipédia, une usuários de internet e população por país, calcula a taxa de penetração e gera gráficos interativos em 2D e 3D.',
    image: internetImg,
    imageAlt: 'Gráfico 3D de população, usuários de internet e taxa de penetração',
    variant: 'light',
    stack: 'Python · pandas · Plotly',
    repo: repo('global-internet-usage-analysis'),
  },
  {
    id: 'farmtech',
    area: 'iot',
    tag: 'IoT · ESP32 · FIAP',
    title: 'FarmTech: irrigação inteligente',
    description:
      'Sistema de irrigação com ESP32 (simulado no Wokwi) que liga a bomba quando a umidade cai abaixo de 40%, monitora pH e nutrientes NPK para a soja e suspende a irrigação se a previsão do tempo indicar chuva.',
    image: farmtechImg,
    imageAlt: 'Circuito do sistema de irrigação com ESP32 no Wokwi',
    stack: 'C++ · ESP32 · Wokwi · Sensores e relé',
    repo: repo('farmtech-iot-irrigation-esp32'),
  },
  {
    id: 'farmtech-ml',
    area: 'ia',
    tag: 'Machine Learning · Dashboard · FIAP',
    title: 'FarmTech: assistente de irrigação',
    description:
      'Continuação do FarmTech: lê os dados dos sensores no Oracle Cloud, treina um modelo de regressão e mostra tudo em um dashboard Streamlit com simulador que indica quando acionar a irrigação.',
    variant: 'brand',
    brandText: 'FarmTech IA',
    stack: 'Python · scikit-learn · Streamlit · Oracle Cloud',
    repo: repo('farmtech-irrigation-ml-dashboard'),
  },
  {
    id: 'caneguard',
    area: 'software',
    tag: 'Agro · Integração de APIs · FIAP',
    title: 'CaneGuard',
    description:
      'Monitora a perda na colheita mecanizada de cana: calcula perda em t/ha e %, classifica o risco, estima o ATR e cruza com o clima do local (Open-Meteo), salvando os registros em banco Oracle.',
    variant: 'brand',
    brandText: 'CaneGuard',
    stack: 'Python · Oracle · Open-Meteo · pandas',
    repo: repo('caneguard-harvest-loss-monitor'),
  },
  {
    id: 'agro-r',
    area: 'ia',
    tag: 'Estatística · R · FIAP',
    title: 'Mercado de milho e soja',
    description:
      'Análise exploratória com dados reais da CONAB: tendência central, dispersão, separatrizes e gráficos, com menu interativo para comparar milho, soja e o cenário total.',
    variant: 'brand',
    brandText: 'R · CONAB',
    stack: 'R · readxl · Estatística descritiva',
    repo: repo('agro-market-analysis-R'),
  },
  {
    id: 'portugol',
    area: 'software',
    tag: 'Compiladores · IFSP',
    title: 'Compilador de Visualg (Portugol)',
    description:
      'Compilador e interpretador de Visualg, a linguagem usada para ensinar lógica de programação, com as fases léxica, sintática e semântica separadas e uma IDE própria que mostra tokens, árvore sintática, tabela de símbolos e erros com a linha exata.',
    image: portugolImg,
    imageAlt: 'IDE do compilador de Visualg executando um programa com funções',
    stat: { value: '4 fases', label: 'léxica, sintática, semântica e execução, com 19 testes' },
    stack: 'Python · Tkinter · unittest',
    repo: repo('portugol-compiler-python'),
  },
  {
    id: 'segurai',
    area: 'ia',
    tag: 'Challenge SOMPO · FIAP',
    title: 'SegurAÍ',
    description:
      'Plataforma de prevenção de sinistros agrícolas, pensada para reduzir perdas no campo antes que elas aconteçam, com apoio de IA e dados.',
    variant: 'brand',
    brandText: 'SegurAÍ',
    stack: 'IA · Dados · Web',
  },
]
