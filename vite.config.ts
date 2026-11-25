import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// IMPORTANTE: no GitHub Pages o site fica em https://<usuario>.github.io/<repositorio>/
// então o "base" precisa ser exatamente o nome do repositório (portifolio, sem hífen).
// Se um dia usar domínio próprio ou o repositório <usuario>.github.io, troque para '/'.
export default defineConfig({
  base: '/portifolio/',
  plugins: [react()],
})
