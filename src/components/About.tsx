import { Bot, Cloud, Code2 } from 'lucide-react'
import { roles } from '../data'
import { Reveal, SectionHeader, TiltCard } from './ui'

const icons = { bot: Bot, code: Code2, cloud: Cloud }

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        index="01"
        eyebrow="What I do"
        title={
          <>
            I build AI that <span className="text-accent">actually ships.</span>
          </>
        }
      />

      <div className="grid gap-6 md:grid-cols-3">
        {roles.map((r, i) => {
          const Icon = icons[r.icon]
          return (
            <Reveal key={r.title} delay={i * 0.1} className={i === 1 ? 'md:translate-y-8' : ''}>
              <TiltCard className="glass p-8 transition-colors hover:border-accent/60">
                <div className="grid h-16 w-16 place-items-center rounded-2xl border-2 border-accent/50 text-accent transition-transform duration-500 group-hover:rotate-12 group-hover:scale-110 group-hover:bg-accent group-hover:text-ink">
                  <Icon size={30} strokeWidth={1.75} />
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold">{r.title}</h3>
                <p className="mt-2 text-muted">{r.line}</p>
              </TiltCard>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
