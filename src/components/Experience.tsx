import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { experience } from '../data'
import { Reveal, SectionHeader } from './ui'

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const height = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])

  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <SectionHeader
        index="02"
        eyebrow="Where I've worked"
        title={
          <>
            Experience<span className="text-accent">.</span>
          </>
        }
      />

      <ol ref={ref} className="relative space-y-10">
        <span aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-line sm:left-7" />
        <motion.span aria-hidden style={{ height }} className="absolute left-5 top-0 w-[2px] bg-accent sm:left-7" />

        {experience.map((job, i) => (
          <li key={job.company} className="relative pl-14 sm:pl-24">
            <div
              className={`absolute left-0 top-0 grid h-10 w-10 place-items-center overflow-hidden rounded-xl bg-white p-1.5 ring-2 sm:h-14 sm:w-14 sm:rounded-2xl sm:p-2 ${
                job.current ? 'ring-accent' : 'ring-line'
              }`}
            >
              <img src={job.logo} alt={`${job.company} logo`} className="h-full w-full object-contain" loading="lazy" />
            </div>
            <Reveal delay={i * 0.05}>

              <div className="group glass rounded-3xl p-5 transition hover:border-accent/50 sm:p-8">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-xl font-bold sm:text-2xl">{job.role}</h3>
                    <p className="font-semibold text-accent">{job.company}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-xs font-medium ${
                      job.current ? 'bg-accent text-ink' : 'border border-line text-muted'
                    }`}
                  >
                    {job.period}
                  </span>
                </div>
                <p className="mt-4 text-muted">{job.summary}</p>

                <div className={`mt-6 grid gap-4 ${job.projects.length > 1 ? 'md:grid-cols-2' : ''}`}>
                  {job.projects.map((pr) => (
                    <div
                      key={pr.name}
                      className="rounded-2xl border border-line bg-fg/[0.02] p-5 transition hover:border-accent/40"
                    >
                      <h4 className="font-display text-base font-bold">{pr.name}</h4>
                      <p className="mt-0.5 font-mono text-[11px] text-accent">{pr.stack}</p>
                      <ul className="mt-3 space-y-2">
                        {pr.points.map((p) => (
                          <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-fg/85">
                            <span className="mt-[0.5rem] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {job.tags.map((t) => (
                    <span key={t} className="rounded-full border border-line px-3 py-1 text-xs text-muted">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  )
}
