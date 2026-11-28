import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { Command, Download, Menu, Moon, Sun, X } from 'lucide-react'
import { profile, sections } from '../data'
import { GithubIcon, HackerRankIcon, LinkedinIcon, Logo } from './ui'

export function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute left-1/2 top-[-20vh] h-[70vh] w-[80vw] -translate-x-1/2 rounded-full bg-brand/25 blur-[120px] dark:bg-brand/30" />
    </div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  return <motion.div aria-hidden style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-accent" />
}

const socials = [
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'HackerRank', href: profile.hackerrank, Icon: HackerRankIcon },
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
]

export function SideRails() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top')
      const limit = hero ? hero.offsetHeight * 0.75 : window.innerHeight * 0.75
      setShow(window.scrollY > limit)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const spring = { type: 'spring' as const, stiffness: 140, damping: 20 }

  return (
    <AnimatePresence>
      {show && (
      <motion.div
        key="socials"
        initial={{ y: '100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={spring}
        className="fixed bottom-0 left-6 z-40 hidden flex-col items-center gap-5 xl:flex"
      >
        {socials.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="text-accent transition hover:-translate-y-1 hover:scale-110 hover:text-fg"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
        <span className="mt-1 h-28 w-px bg-accent/60" />
      </motion.div>
      )}
      {show && (
      <motion.div
        key="email"
        initial={{ y: '-100%', opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '-100%', opacity: 0 }}
        transition={{ ...spring, delay: 0.08 }}
        className="fixed right-6 top-0 z-40 hidden flex-col items-center gap-6 xl:flex"
      >
        <span className="h-28 w-px bg-accent/60" />
        <a
          href={`mailto:${profile.email}`}
          className="font-mono text-xs tracking-[0.2em] text-accent transition hover:translate-y-1 hover:text-fg"
          style={{ writingMode: 'vertical-rl' }}
        >
          {profile.email}
        </a>
      </motion.div>
      )}
    </AnimatePresence>
  )
}

interface NavProps {
  dark: boolean
  onToggleTheme: () => void
  onOpenPalette: () => void
}

export function Navbar({ dark, onToggleTheme, onOpenPalette }: NavProps) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const isMac = /Mac|iPhone|iPad/.test(navigator.platform)

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Main"
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl px-3 py-2 transition-all duration-500 sm:px-4 ${
          scrolled ? 'glass shadow-lg shadow-black/10' : 'border border-transparent'
        }`}
      >
        <a href="#top" className="group flex items-center gap-3">
          <Logo className="h-7 w-8 transition-transform duration-500 group-hover:rotate-[360deg]" />
          <span className="font-display text-lg font-bold tracking-tight">{profile.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {sections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                  active === s.id ? 'text-ink' : 'text-muted hover:text-fg'
                }`}
              >
                {active === s.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            onClick={onOpenPalette}
            className="hidden items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs text-muted transition hover:text-fg lg:flex"
            aria-label="Open command palette"
          >
            <Command size={13} /> {isMac ? '⌘' : 'Ctrl'} K
          </button>
          <button
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted transition hover:bg-fg/5 hover:text-fg"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={dark ? 'sun' : 'moon'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                {dark ? <Sun size={17} /> : <Moon size={17} />}
              </motion.span>
            </AnimatePresence>
          </button>
          <a
            href={profile.resume}
            download
            className="hidden items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-sm font-semibold text-ink transition hover:brightness-110 sm:flex"
          >
            <Download size={15} /> Resume
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="grid h-9 w-9 place-items-center rounded-lg text-muted hover:text-fg md:hidden"
          >
            {open ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="glass absolute inset-x-4 top-20 rounded-2xl bg-bg/95 p-3 md:hidden"
          >
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3 font-display text-lg font-bold hover:bg-fg/5"
              >
                {s.label}
              </a>
            ))}
            <div className="mt-2 flex items-center gap-2 px-2">
              {socials.map(({ label, href, Icon }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={label} className="p-2 text-accent">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
              <a
                href={profile.resume}
                download
                className="ml-auto flex items-center gap-2 rounded-xl bg-accent px-4 py-2.5 font-semibold text-ink"
              >
                <Download size={16} /> Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
