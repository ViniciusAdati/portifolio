import { About } from './components/About'
import { Contact } from './components/Contact'
import { CursorGlow } from './components/CursorGlow'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Nav } from './components/Nav'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Timeline } from './components/Timeline'

export default function App() {
  return (
    <>
      <CursorGlow />
      <Nav />
      <Hero />
      <main>
        <About />
        <Timeline />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  )
}
