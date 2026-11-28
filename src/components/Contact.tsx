import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { profile } from '../data'
import { GithubIcon, HackerRankIcon, LinkedinIcon, Logo, Reveal, useCopy } from './ui'

const links = [
  { label: 'LinkedIn', href: profile.linkedin, Icon: LinkedinIcon },
  { label: 'GitHub', href: profile.github, Icon: GithubIcon },
  { label: 'HackerRank', href: profile.hackerrank, Icon: HackerRankIcon },
]

export function Contact() {
  const { copied, copy } = useCopy()

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
      <Reveal>
        <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted"><span className="text-accent">05</span><span className="h-px w-10 bg-line" />Contact</p>
        <h2 className="mt-4 font-display text-5xl font-semibold leading-[1.02] tracking-[-0.04em] sm:text-8xl">
          Let's build
          <br />
          something <span className="text-accent">agentic.</span>
        </h2>
      </Reveal>

      <Reveal delay={0.1} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center">
        <a
          href={`mailto:${profile.email}?subject=Hello%20Rohith`}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-7 py-4 text-base font-semibold text-ink shadow-lg shadow-accent/20 transition hover:-translate-y-0.5 hover:brightness-110"
        >
          Say hello <ArrowUpRight size={20} />
        </a>
        <button
          onClick={() => copy(profile.email)}
          aria-label="Copy email address"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-4 font-mono text-sm transition hover:border-accent"
        >
          {copied ? <Check size={16} className="text-accent" /> : <Copy size={16} />}
          {copied ? 'Copied!' : profile.email}
        </button>
      </Reveal>

      <Reveal delay={0.2} className="mt-10 flex flex-wrap gap-3">
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-medium transition hover:border-accent hover:text-accent"
          >
            <Icon className="h-4 w-4" /> {label}
          </a>
        ))}
      </Reveal>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl items-center justify-center gap-3 border-t border-line px-5 py-8 text-sm text-muted sm:px-8">
      <Logo className="h-5 w-6" />
      <span>© {new Date().getFullYear()} {profile.name}</span>
    </footer>
  )
}
