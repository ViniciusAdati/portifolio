// Funções matemáticas usadas nas animações do scroll.

export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x))

/** Progresso (0..1) de `p` dentro do intervalo [a, b]. */
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a))

export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)

export const easeInOut = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/** "Overshoot": passa um pouco do valor final e volta (efeito elástico). */
export const back = (t: number) => {
  const c1 = 1.70158
  const c3 = c1 + 1
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2)
}

export type RGB = [number, number, number]

/** Mistura duas cores RGB e devolve uma string CSS. */
export const mixRgb = (a: RGB, b: RGB, t: number) =>
  `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * t)).join(',')})`
