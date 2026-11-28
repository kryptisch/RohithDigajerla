import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, X } from 'lucide-react'
import { projects, type Category, type Project } from '../data'
import { Reveal, SectionHeader } from './ui'

const filters: ('All' | Category)[] = ['All', 'Agentic AI', 'Full Stack', 'Cloud']

function ProjectCard({ p, n, featured, onOpen }: { p: Project; n: number; featured: boolean; onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      aria-label={`Open project: ${p.title}`}
      className="group glass relative flex h-full w-full flex-col overflow-hidden rounded-3xl p-6 text-left transition duration-300 hover:-translate-y-1 hover:border-accent/60 sm:p-8"
    >
      <span
        aria-hidden
        className="accent-serif absolute right-6 top-5 text-3xl text-muted/40 transition-colors group-hover:text-accent sm:right-8 sm:top-7"
      >
        {String(n).padStart(2, '0')}
      </span>

      <div className="flex items-center gap-2">
        {p.categories.map((c) => (
          <span key={c} className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent">
            {c}
          </span>
        ))}
      </div>

      <h3 className={`mt-5 font-display font-bold leading-tight ${featured ? 'text-3xl sm:text-4xl' : 'text-2xl'}`}>
        {p.title}
      </h3>
      <p className="mt-1 font-mono text-xs uppercase tracking-wider text-muted">{p.org}</p>
      <p className={`mt-4 text-muted ${featured ? 'max-w-xl text-lg' : ''}`}>{p.blurb}</p>

      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <div className="flex gap-6">
          {p.metrics.map((m) => (
            <div key={m.label}>
              <p className="font-display text-xl font-bold text-accent sm:text-2xl">{m.value}</p>
              <p className="text-xs text-muted">{m.label}</p>
            </div>
          ))}
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border-2 border-line transition duration-300 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-ink">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </button>
  )
}

function ProjectModal({ p, onClose }: { p: Project; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-end justify-center bg-black/60 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-title"
        initial={{ y: 60, rotate: -2, opacity: 0 }}
        animate={{ y: 0, rotate: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border-2 border-accent bg-bg p-7 sm:rounded-3xl sm:p-10"
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full border border-line text-muted transition hover:rotate-90 hover:text-fg"
        >
          <X size={18} />
        </button>

        <p className="font-mono text-xs uppercase tracking-wider text-accent">{p.org}</p>
        <h3 id="project-title" className="mt-2 pr-10 font-display text-3xl font-semibold tracking-[-0.03em] sm:text-4xl">
          {p.title}
        </h3>

        <div className="mt-7 grid grid-cols-3 gap-3">
          {p.metrics.map((m) => (
            <div key={m.label} className="rounded-2xl bg-accent/10 p-4">
              <p className="font-display text-2xl font-bold text-accent">{m.value}</p>
              <p className="text-xs text-muted">{m.label}</p>
            </div>
          ))}
        </div>

        <ul className="mt-7 space-y-3">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 leading-relaxed">
              <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
              {h}
            </li>
          ))}
        </ul>

        <div className="mt-7 flex flex-wrap gap-2">
          {p.stack.map((s) => (
            <span key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs">
              {s}
            </span>
          ))}
        </div>
        <p className="mt-6 text-xs text-muted">Enterprise client work · shared within NDA limits.</p>
      </motion.div>
    </motion.div>
  )
}

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const [open, setOpen] = useState<Project | null>(null)
  const list = filter === 'All' ? projects : projects.filter((p) => p.categories.includes(filter))
  const restCount = filter === 'All' ? list.length - 1 : list.length

  return (
    <section id="projects" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        index="03"
        eyebrow="Selected projects"
        title={
          <>
            Things I've <span className="text-accent">built.</span>
          </>
        }
      />

      <Reveal className="mb-8">
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`rounded-full border-2 px-4 py-1.5 text-sm font-semibold transition ${
                filter === f ? 'border-accent bg-accent text-ink' : 'border-line text-muted hover:border-accent hover:text-fg'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </Reveal>

      <motion.div layout className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {list.map((p, i) => {
            const featured = i === 0 && filter === 'All'
            const lastOdd = i === list.length - 1 && restCount % 2 === 1
            return (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                className={featured || lastOdd ? 'md:col-span-2' : ''}
              >
                <ProjectCard p={p} n={projects.indexOf(p) + 1} featured={featured} onOpen={() => setOpen(p)} />
              </motion.div>
            )
          })}
        </AnimatePresence>
      </motion.div>

      <AnimatePresence>{open && <ProjectModal p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
