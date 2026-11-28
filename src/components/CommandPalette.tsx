import { useEffect, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, Copy, Download, Hash, Mail, Moon, Search, Sun } from 'lucide-react'
import { profile, sections } from '../data'
import { GithubIcon, HackerRankIcon, LinkedinIcon } from './ui'

interface Action {
  id: string
  label: string
  group: string
  icon: ReactNode
  run: () => void
}

interface Props {
  open: boolean
  onClose: () => void
  dark: boolean
  onToggleTheme: () => void
}

export function CommandPalette({ open, onClose, dark, onToggleTheme }: Props) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const actions: Action[] = useMemo(
    () => [
      ...sections.map((s) => ({
        id: `go-${s.id}`,
        label: `Go to ${s.label}`,
        group: 'Navigate',
        icon: <Hash size={16} />,
        run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }),
      })),
      {
        id: 'resume',
        label: 'Download resume',
        group: 'Actions',
        icon: <Download size={16} />,
        run: () => {
          const a = document.createElement('a')
          a.href = profile.resume
          a.download = ''
          a.click()
        },
      },
      {
        id: 'email',
        label: 'Send an email',
        group: 'Actions',
        icon: <Mail size={16} />,
        run: () => (window.location.href = `mailto:${profile.email}`),
      },
      {
        id: 'copy',
        label: 'Copy email address',
        group: 'Actions',
        icon: <Copy size={16} />,
        run: () => void navigator.clipboard?.writeText(profile.email),
      },
      {
        id: 'theme',
        label: dark ? 'Switch to light mode' : 'Switch to dark mode',
        group: 'Actions',
        icon: dark ? <Sun size={16} /> : <Moon size={16} />,
        run: onToggleTheme,
      },
      {
        id: 'linkedin',
        label: 'Open LinkedIn',
        group: 'Links',
        icon: <LinkedinIcon className="h-4 w-4" />,
        run: () => window.open(profile.linkedin, '_blank', 'noopener'),
      },
      {
        id: 'github',
        label: 'Open GitHub',
        group: 'Links',
        icon: <GithubIcon className="h-4 w-4" />,
        run: () => window.open(profile.github, '_blank', 'noopener'),
      },
      {
        id: 'hackerrank',
        label: 'Open HackerRank',
        group: 'Links',
        icon: <HackerRankIcon className="h-4 w-4" />,
        run: () => window.open(profile.hackerrank, '_blank', 'noopener'),
      },
    ],
    [dark, onToggleTheme],
  )

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()))

  useEffect(() => {
    if (open) {
      setQuery('')
      setIndex(0)
      setTimeout(() => inputRef.current?.focus(), 10)
    }
  }, [open])

  useEffect(() => setIndex(0), [query])

  const execute = (a?: Action) => {
    if (!a) return
    onClose()
    setTimeout(a.run, 60)
  }

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setIndex((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      execute(filtered[index])
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  let lastGroup = ''

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={onKeyDown}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-bg shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={17} className="text-muted" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search…"
                className="h-14 flex-1 bg-transparent text-[15px] outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2" role="listbox">
              {filtered.length === 0 && <li className="px-3 py-8 text-center text-sm text-muted">No results.</li>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup
                lastGroup = a.group
                return (
                  <li key={a.id} role="option" aria-selected={i === index}>
                    {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{a.group}</p>}
                    <button
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => execute(a)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-colors ${
                        i === index ? 'bg-fg/[0.07] text-fg' : 'text-muted'
                      }`}
                    >
                      <span className="text-muted">{a.icon}</span>
                      {a.label}
                      {i === index && <ArrowRight size={14} className="ml-auto" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
