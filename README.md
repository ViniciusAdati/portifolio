# Portfólio · Vinicius Adati

Meu site pessoal: quem sou, trajetória, stack e projetos.

**🔗 No ar:** https://viniciusadati.github.io/portifolio/

![Prévia do portfólio](docs/preview.png)

## Seções

- **Sobre:** analista de TI fullstack, Engenharia da Computação (IFSP) e Tecnólogo em IA (FIAP).
- **Trajetória:** linha do tempo de trabalho e estudos.
- **Skills:** stack de frontend, backend, dados e IA, infraestrutura e embarcados.
- **Projetos:** Touchless Desktop Controller, Classificação de embalagens com CNN, FarmTech, Compilador de Visualg e SegurAÍ, com imagens e vídeos.
- **Contato.**

## Tecnologias

React 18 · TypeScript · Vite · Tailwind CSS · GitHub Actions + GitHub Pages

## Estrutura

```
src/
  components/   # seções da página (Hero, About, Timeline, Skills, Projects, Contact...)
  data/         # conteúdo em TypeScript: perfil, projetos, skills, trajetória
  hooks/        # useReducedMotion, useTilt
  assets/media/ # imagens e vídeos dos projetos
.github/workflows/deploy.yml  # build e publicação no GitHub Pages a cada push
```

Para mudar o conteúdo, basta editar os arquivos em `src/data/`.

## Como rodar

```bash
npm install
npm run dev      # servidor local
npm run build    # gera a versão de produção em dist/
```
