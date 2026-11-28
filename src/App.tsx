import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Background, Navbar, ScrollProgress, SideRails } from './components/Chrome'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Experience } from './components/Experience'
import { Projects } from './components/Projects'
import { Skills } from './components/Skills'
import { Contact, Footer } from './components/Contact'
import { CommandPalette } from './components/CommandPalette'
import { useTheme } from './components/ui'

export default function App() {
  const { dark, toggle } = useTheme()
  const [paletteOpen, setPaletteOpen] = useState(false)
  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteOpen((o) => !o)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="noise relative min-h-screen overflow-x-clip">
        <a
          href="#about"
          className="sr-only z-[100] rounded-lg bg-accent px-4 py-2 text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <ScrollProgress />
        <Background />
        <Navbar dark={dark} onToggleTheme={toggle} onOpenPalette={() => setPaletteOpen(true)} />
        <SideRails />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
        <CommandPalette open={paletteOpen} onClose={closePalette} dark={dark} onToggleTheme={toggle} />
      </div>
    </MotionConfig>
  )
}
