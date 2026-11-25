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
import { profile } from './profile'

// TODO: troque cada `repo` pelo link do repositório (ex.: https://github.com/ViniciusAdati/<repo>).
// Enquanto isso, todos apontam para o seu perfil.
const REPO = profile.github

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
  repo: string
  demos: Demo[]
}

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
  repo: REPO,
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
    id: 'cnn',
    tag: 'Deep Learning · Visão computacional',
    title: 'Classificação de embalagens com CNN',
    description:
      'CNN em TensorFlow/Keras que classifica 6 materiais (vidro marrom, verde e branco, metal, plástico e papelão). Compara o treino com e sem data augmentation e testa em fotos reais tiradas por mim.',
    image: cnnImg,
    imageAlt: 'Curvas de acurácia e perda do modelo com data augmentation',
    variant: 'light',
    stat: { value: '50% → 66,7%', label: 'acerto nas fotos reais, sem → com data augmentation' },
    stack: 'Python · TensorFlow/Keras · scikit-learn · Pillow',
    repo: REPO,
  },
  {
    id: 'farmtech',
    tag: 'IoT · ESP32 · FIAP',
    title: 'FarmTech: irrigação inteligente',
    description:
      'Sistema de irrigação com ESP32 (simulado no Wokwi) que liga a bomba quando a umidade cai abaixo de 40%, monitora pH e nutrientes NPK para a soja e suspende a irrigação se a previsão do tempo indicar chuva.',
    image: farmtechImg,
    imageAlt: 'Circuito do sistema de irrigação com ESP32 no Wokwi',
    stack: 'C++ · ESP32 · Wokwi · Sensores e relé',
    repo: REPO,
  },
  {
    id: 'portugol',
    tag: 'Compiladores · Projeto acadêmico',
    title: 'Compilador de Visualg (Portugol)',
    description:
      'Ferramenta em Python que analisa e executa código Visualg, a linguagem usada para ensinar lógica de programação. Tem interface gráfica e suporta variáveis, funções, se/senão, escolha/caso e para…até.',
    image: portugolImg,
    imageAlt: 'Interface do analisador de código Visualg em Python',
    stack: 'Python · Tkinter · Expressões regulares',
    repo: REPO,
  },
  {
    id: 'segurai',
    tag: 'Challenge SOMPO · FIAP',
    title: 'SegurAÍ',
    description:
      'Plataforma de prevenção de sinistros agrícolas, pensada para reduzir perdas no campo antes que elas aconteçam, com apoio de IA e dados.',
    variant: 'brand',
    brandText: 'SegurAÍ',
    stack: 'Fullstack · IA · Dados',
  },
]
