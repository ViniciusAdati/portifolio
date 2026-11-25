/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  // O visual do site está em src/index.css. O "preflight" (reset do Tailwind) fica
  // desligado para não alterar esse visual; as classes utilitárias continuam disponíveis.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        brasil: { verde: '#009c3b', amarelo: '#ffdf00', azul: '#002776' },
        japao: { vermelho: '#e8323c' },
        ink: '#0c0c10',
        paper: '#f4f1ea',
      },
      fontFamily: {
        display: ["'Shippori Mincho'", 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
